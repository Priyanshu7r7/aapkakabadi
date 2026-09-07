import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer-complaints',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="dashboard-wrapper">
      <div class="color-blob blob-purple"></div>
      <div class="color-blob blob-blue"></div>
      
      <!-- Top Nav -->
      <nav class="dash-nav">
        <div class="brand-logo" routerLink="/customer" style="cursor:pointer">
          <div class="logo-icon">♻</div>
          <span>Aapka<strong>Kabadi</strong></span>
        </div>
        <div class="nav-actions">
          <a routerLink="/customer" class="nav-link">← Back to Dashboard</a>
          <button class="btn-logout" (click)="logout()">Logout</button>
        </div>
      </nav>

      <div class="container dash-container relative z-10">
        <div class="page-header mb-5">
          <h2 class="section-title">Support & Complaints</h2>
          <p class="text-muted mt-2">We're here to help. Report an issue with a recent pickup or view your past support tickets.</p>
        </div>

        <div class="dash-grid">
          <!-- Submit New Complaint Form -->
          <div class="dash-glass-card h-fit">
            <h3 class="card-title mb-4">File a New Complaint</h3>
            
            <div class="custom-input-group">
              <label class="custom-label">Select a Past Pickup (Optional)</label>
              <select class="custom-input" [(ngModel)]="newComplaint.pickup_id">
                <option value="">-- General Issue --</option>
                <option *ngFor="let p of pickups" [value]="p.id">
                  {{p.scheduled_date | date}} - {{p.scrap_type?.name}}
                </option>
              </select>
            </div>
            
            <div class="custom-input-group">
              <label class="custom-label">Description of Issue</label>
              <textarea class="custom-input" [(ngModel)]="newComplaint.description" placeholder="Please describe what went wrong..." rows="5"></textarea>
            </div>
            
            <button class="btn-primary-gradient mt-2 w-100" (click)="submitComplaint()" [disabled]="!newComplaint.description.trim()">Submit Complaint</button>
          </div>

          <!-- My Complaints History -->
          <div class="dash-glass-card">
            <h3 class="card-title mb-4">My Past Complaints</h3>
            
            <div *ngIf="complaints.length === 0" class="empty-state">
              <div class="e-icon">🎧</div>
              <p>You haven't filed any complaints yet.</p>
            </div>
            
            <div class="complaints-list">
              <div *ngFor="let c of complaints" class="complaint-card">
                <div class="c-header">
                  <div class="c-date">{{c.created_at | date:'medium'}}</div>
                  <div class="c-badge" [ngClass]="c.status.toLowerCase()">{{c.status}}</div>
                </div>
                <div *ngIf="c.pickup_id" class="c-context text-sm mb-2">
                  <strong>Related Pickup:</strong> {{getPickupContext(c.pickup_id)}}
                </div>
                <p class="c-desc">{{c.description}}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    /* Layout & Background */
    .dashboard-wrapper {
      min-height: 100vh; background: #f8fafc; position: relative; overflow-x: hidden; padding-bottom: 60px;
      font-family: 'Inter', system-ui, sans-serif;
    }
    .color-blob { position: absolute; border-radius: 50%; filter: blur(100px); opacity: 0.5; pointer-events: none; }
    .blob-purple { width: 700px; height: 700px; background: rgba(139, 92, 246, 0.15); top: -200px; left: -100px; }
    .blob-blue { width: 600px; height: 600px; background: rgba(59, 130, 246, 0.15); bottom: -100px; right: -100px; }
    
    .dash-container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    
    /* Navigation */
    .dash-nav {
      display: flex; justify-content: space-between; align-items: center;
      padding: 20px 40px; background: rgba(255,255,255,0.7); backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.8); margin-bottom: 40px;
      position: sticky; top: 0; z-index: 50; box-shadow: 0 4px 20px rgba(0,0,0,0.02);
    }
    .brand-logo { display: flex; align-items: center; gap: 10px; font-size: 1.5rem; color: #0f172a; }
    .logo-icon { width: 35px; height: 35px; background: linear-gradient(135deg, #10b981, #059669); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
    .nav-actions { display: flex; align-items: center; gap: 20px; }
    .nav-link { font-weight: 600; color: #64748b; text-decoration: none; transition: color 0.2s; }
    .nav-link:hover { color: #0f172a; }
    .btn-logout { padding: 8px 16px; border-radius: 10px; border: 2px solid rgba(15,23,42,0.1); background: transparent; font-weight: 600; cursor: pointer; transition: all 0.2s; }
    .btn-logout:hover { background: #0f172a; color: white; border-color: #0f172a; }

    /* Typography */
    .section-title { font-size: 2.2rem; font-weight: 800; color: #0f172a; margin: 0; }
    .card-title { font-size: 1.4rem; font-weight: 800; color: #0f172a; }

    /* Dashboard Grid */
    .dash-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; align-items: start; }
    @media(max-width: 900px) { .dash-grid { grid-template-columns: 1fr; } }

    .dash-glass-card {
      background: rgba(255,255,255,0.7); backdrop-filter: blur(25px);
      border: 1px solid white; border-radius: 30px; padding: 40px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.04);
    }
    .h-fit { height: fit-content; }

    /* Forms */
    .custom-input-group { margin-bottom: 20px; }
    .custom-label { display: block; font-size: 0.95rem; font-weight: 700; color: #475569; margin-bottom: 8px; }
    .custom-input { 
      width: 100%; padding: 14px 20px; border-radius: 14px; border: 2px solid rgba(0,0,0,0.05);
      background: rgba(255,255,255,0.9); font-size: 1rem; color: #0f172a; transition: all 0.3s; box-sizing: border-box; font-family: inherit;
    }
    .custom-input:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 4px rgba(59,130,246,0.1); background: white; }
    
    .btn-primary-gradient {
      padding: 16px 20px; border-radius: 14px; background: linear-gradient(135deg, #3b82f6, #2563eb);
      color: white; font-size: 1.1rem; font-weight: 700; border: none; cursor: pointer;
      box-shadow: 0 10px 20px rgba(59,130,246,0.2); transition: all 0.3s;
    }
    .btn-primary-gradient:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 15px 30px rgba(59,130,246,0.3); }
    .btn-primary-gradient:disabled { opacity: 0.6; cursor: not-allowed; }

    /* Complaints List */
    .empty-state { text-align: center; padding: 40px 20px; color: #64748b; font-weight: 500; }
    .e-icon { font-size: 4rem; margin-bottom: 10px; opacity: 0.5; }
    
    .complaints-list { display: flex; flex-direction: column; gap: 15px; }
    .complaint-card { 
      background: white; border-radius: 20px; padding: 25px;
      border: 1px solid rgba(0,0,0,0.03); box-shadow: 0 5px 15px rgba(0,0,0,0.02);
    }
    .c-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; border-bottom: 1px solid #f1f5f9; padding-bottom: 10px; }
    .c-date { font-weight: 700; color: #475569; font-size: 0.95rem; }
    .c-badge { padding: 6px 12px; border-radius: 30px; font-size: 0.75rem; font-weight: 800; letter-spacing: 0.5px; text-transform: uppercase; }
    .c-badge.open { background: #fef3c7; color: #d97706; }
    .c-badge.resolved { background: #d1fae5; color: #059669; }
    .c-context { color: #64748b; }
    .c-desc { color: #334155; line-height: 1.6; margin: 0; font-size: 0.95rem; }

    /* Utils */
    .w-100 { width: 100%; }
    .mt-2 { margin-top: 0.5rem; }
    .mt-4 { margin-top: 1.5rem; }
    .mt-5 { margin-top: 3rem; }
    .mb-2 { margin-bottom: 0.5rem; }
    .mb-4 { margin-bottom: 1.5rem; }
    .mb-5 { margin-bottom: 3rem; }
    .text-muted { color: #64748b; }
    .text-sm { font-size: 0.85rem; }
    .z-10 { z-index: 10; }
    .relative { position: relative; }

    @media (max-width: 768px) {
      .dash-nav { padding: 15px 20px; flex-direction: column; gap: 15px; }
      .brand-logo { font-size: 1.2rem; }
      .dash-glass-card { padding: 25px 20px; border-radius: 20px; }
      .section-title { font-size: 1.8rem; text-align: center; }
      .page-header p { text-align: center; }
      .card-title { font-size: 1.2rem; }
    }
  `]
})
export class CustomerComplaintsComponent implements OnInit {
  pickups: any[] = [];
  complaints: any[] = [];

  newComplaint = {
    pickup_id: '',
    description: ''
  };

  private apiUrl = '/api/v1';

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadPickups();
    this.loadComplaints();
    
    // If navigated from dashboard with a pickup_id
    this.route.queryParams.subscribe(params => {
      if (params['pickup_id']) {
        this.newComplaint.pickup_id = params['pickup_id'];
      }
    });
  }

  loadPickups() {
    this.http.get<any[]>(`${this.apiUrl}/pickups/`).subscribe(res => {
      this.pickups = res || [];
      this.cdr.detectChanges();
    });
  }

  loadComplaints() {
    this.http.get<any[]>(`${this.apiUrl}/complaints/`).subscribe(res => {
      this.complaints = res || [];
      this.cdr.detectChanges();
    });
  }

  submitComplaint() {
    if (!this.newComplaint.description.trim()) return;

    // Send null instead of empty string if no pickup is selected
    const payload = {
      pickup_id: this.newComplaint.pickup_id ? this.newComplaint.pickup_id : null,
      description: this.newComplaint.description
    };

    this.http.post(`${this.apiUrl}/complaints/`, payload).subscribe({
      next: () => {
        alert('Complaint filed successfully. Our support team will review it shortly.');
        this.newComplaint.description = '';
        this.newComplaint.pickup_id = '';
        this.loadComplaints();
      },
      error: (err) => {
        alert('Error filing complaint. Please try again.');
      }
    });
  }

  getPickupContext(pickupId: string): string {
    const p = this.pickups.find(x => x.id === pickupId);
    if (!p) return pickupId;
    const date = new Date(p.scheduled_date).toLocaleDateString();
    return `${date} - ${p.scrap_type?.name || 'Item'}`;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
