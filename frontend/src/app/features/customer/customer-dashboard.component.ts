import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="dashboard-wrapper">
      <div class="color-blob blob-green"></div>
      <div class="color-blob blob-mint"></div>
      
      <!-- Top Nav -->
      <nav class="dash-nav">
        <div class="brand-logo">
          <div class="logo-icon">♻</div>
          <span>Aapka<strong>Kabadi</strong></span>
        </div>
        <div class="nav-actions">
          <a routerLink="/customer/complaints" class="nav-link">My Support</a>
          <button class="btn-logout" (click)="logout()">Logout</button>
        </div>
      </nav>

      <div class="container dash-container relative z-10">
        
        <!-- Live Rates Section -->
        <div class="dash-section">
          <h2 class="section-title">Today's Live Rates</h2>
          <div class="rates-grid mt-4">
            <div *ngFor="let rate of scrapTypes" class="rate-card">
              <div class="r-icon">{{getEmojiForScrapType(rate.name)}}</div>
              <div class="r-details">
                <div class="r-name">{{rate.name}}</div>
                <div class="r-price">₹{{rate.current_rate_per_kg}}<span class="r-unit">/kg</span></div>
              </div>
            </div>
          </div>
        </div>

        <div class="dash-grid mt-5">
          <!-- Schedule Form -->
          <div class="dash-glass-card">
            <h3 class="card-title mb-4">Schedule a Pickup</h3>
            
            <div class="custom-input-group">
              <label class="custom-label">What are you selling?</label>
              <select class="custom-input" [(ngModel)]="newPickup.scrap_type_id">
                <option *ngFor="let type of scrapTypes" [value]="type.id">{{type.name}}</option>
              </select>
            </div>
            
            <div class="custom-input-group">
              <label class="custom-label">Approximate Weight (kg)</label>
              <input type="number" class="custom-input" [(ngModel)]="newPickup.approx_weight_kg" placeholder="e.g. 5">
            </div>
            
            <div class="custom-input-group">
              <label class="custom-label">Pickup Address</label>
              <textarea class="custom-input" [(ngModel)]="newPickup.address" placeholder="House No, Street, Landmark" rows="2"></textarea>
            </div>
            
            <div class="custom-input-group">
              <label class="custom-label">Contact Number</label>
              <input type="text" class="custom-input" [(ngModel)]="newPickup.phone_number" placeholder="10-digit number">
            </div>
            
            <div class="custom-input-group">
              <label class="custom-label">Preferred Date</label>
              <input type="date" class="custom-input" [(ngModel)]="newPickup.scheduled_date">
            </div>

            <div class="custom-input-group">
              <label class="custom-label">Preferred Time Slot</label>
              <select class="custom-input" [(ngModel)]="newPickup.time_slot">
                <option value="07:00 AM - 09:00 AM">07:00 AM - 09:00 AM</option>
                <option value="09:00 AM - 11:00 AM">09:00 AM - 11:00 AM</option>
                <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
                <option value="01:00 PM - 03:00 PM">01:00 PM - 03:00 PM</option>
                <option value="03:00 PM - 05:00 PM">03:00 PM - 05:00 PM</option>
              </select>
            </div>
            
            <button class="btn-primary-gradient mt-2 w-100" (click)="schedulePickup()">Confirm Pickup Schedule</button>
          </div>

          <!-- My Pickups -->
          <div class="dash-glass-card">
            <h3 class="card-title mb-4">Pickup History</h3>
            
            <div *ngIf="pickups.length === 0" class="empty-state">
              <div class="e-icon">🗓️</div>
              <p>You haven't scheduled any pickups yet.</p>
            </div>
            
            <div class="pickups-list">
              <div *ngFor="let p of pickups" class="pickup-card">
                <div class="p-header">
                  <div class="p-type">{{p.scrap_type.name}} ({{p.approx_weight_kg}}kg)</div>
                  <div class="p-badge" [ngClass]="p.status.toLowerCase()">{{p.status}}</div>
                </div>
                <div class="p-date">
                  Scheduled for: <strong>{{p.scheduled_date | date}}</strong><br/>
                  Time Slot: <strong>{{p.time_slot}}</strong>
                </div>
                
                <div *ngIf="p.status === 'COMPLETED'" class="mt-3 text-right">
                   <button class="btn-complaint" (click)="complain(p.id)">Report an Issue</button>
                </div>
                <!-- Rating Section -->
                <div *ngIf="p.status === 'COMPLETED'" class="rating-section mt-3">
                  <div *ngIf="!p.rating" class="rate-prompt">
                    <span class="text-sm fw-600 mb-1 d-block">Rate our service:</span>
                    <div class="stars interactive">
                      <span *ngFor="let star of [1,2,3,4,5]" (click)="ratePickup(p.id, star)">★</span>
                    </div>
                  </div>
                  <div *ngIf="p.rating" class="rated-display">
                    <span class="text-sm text-muted">You rated:</span>
                    <div class="stars static">
                      <span *ngFor="let star of [1,2,3,4,5]" [class.filled]="star <= p.rating">★</span>
                    </div>
                  </div>
                </div>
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
    }
    .color-blob {
      position: absolute; border-radius: 50%; filter: blur(100px); opacity: 0.6; pointer-events: none;
    }
    .blob-green { width: 800px; height: 800px; background: rgba(16,185,129,0.15); top: -200px; left: -200px; }
    .blob-mint { width: 600px; height: 600px; background: rgba(52,211,153,0.15); bottom: -100px; right: -100px; }
    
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
    .section-title { font-size: 2rem; font-weight: 800; color: #0f172a; }
    .card-title { font-size: 1.5rem; font-weight: 800; color: #0f172a; }
    .r-price { font-size: 1.4rem; font-weight: 800; color: #10b981; margin: 0; }
    
    /* Ratings */
    .rating-section { border-top: 1px dashed #e2e8f0; padding-top: 12px; }
    .stars { color: #cbd5e1; font-size: 1.2rem; display: flex; gap: 4px; }
    .stars.interactive span { cursor: pointer; transition: color 0.2s; }
    .stars.interactive span:hover, .stars.interactive span:hover ~ span { color: #cbd5e1; }
    .stars.interactive:hover span { color: #fbbf24; }
    .stars.interactive span:hover ~ span { color: #cbd5e1 !important; }
    
    .stars.static span.filled { color: #fbbf24; }
    .fw-600 { font-weight: 600; }
    .d-block { display: block; }
    .mt-3 { margin-top: 1rem; }
    .mb-1 { margin-bottom: 0.25rem; }
    
    /* Pickup List */
    .rates-grid { display: flex; gap: 20px; overflow-x: auto; padding-bottom: 10px; }
    .rate-card { 
      min-width: 200px; background: rgba(255,255,255,0.8); backdrop-filter: blur(10px);
      border: 1px solid white; border-radius: 20px; padding: 20px;
      display: flex; align-items: center; gap: 15px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.03); transition: transform 0.3s;
    }
    .rate-card:hover { transform: translateY(-5px); }
    .r-icon { font-size: 2.5rem; background: #f8fafc; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; border-radius: 15px; }
    .r-name { font-weight: 700; color: #475569; font-size: 1.1rem; }
    .r-unit { font-size: 0.9rem; color: #94a3b8; font-weight: 500; }

    /* Dashboard Grid */
    .dash-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
    @media(max-width: 900px) { .dash-grid { grid-template-columns: 1fr; } }

    .dash-glass-card {
      background: rgba(255,255,255,0.7); backdrop-filter: blur(25px);
      border: 1px solid white; border-radius: 30px; padding: 40px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.04);
    }

    /* Forms */
    .custom-input-group { margin-bottom: 20px; }
    .custom-label { display: block; font-size: 0.95rem; font-weight: 700; color: #475569; margin-bottom: 8px; }
    .custom-input { 
      width: 100%; padding: 14px 20px; border-radius: 14px; border: 2px solid rgba(0,0,0,0.05);
      background: rgba(255,255,255,0.9); font-size: 1rem; color: #0f172a; transition: all 0.3s; box-sizing: border-box; font-family: inherit;
    }
    .custom-input:focus { outline: none; border-color: #10b981; box-shadow: 0 0 0 4px rgba(16,185,129,0.1); background: white; }
    
    .btn-primary-gradient {
      padding: 16px 20px; border-radius: 14px; background: linear-gradient(135deg, #10b981, #059669);
      color: white; font-size: 1.1rem; font-weight: 700; border: none; cursor: pointer;
      box-shadow: 0 10px 20px rgba(16,185,129,0.2); transition: all 0.3s;
    }
    .btn-primary-gradient:hover { transform: translateY(-2px); box-shadow: 0 15px 30px rgba(16,185,129,0.3); }

    /* Pickups List */
    .empty-state { text-align: center; padding: 40px 20px; color: #64748b; font-weight: 500; }
    .e-icon { font-size: 4rem; margin-bottom: 10px; opacity: 0.5; }
    
    .pickups-list { display: flex; flex-direction: column; gap: 15px; }
    .pickup-card { 
      background: white; border-radius: 20px; padding: 25px;
      border: 1px solid rgba(0,0,0,0.03); box-shadow: 0 5px 15px rgba(0,0,0,0.02);
    }
    .p-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .p-type { font-weight: 800; color: #0f172a; font-size: 1.2rem; }
    .p-badge { padding: 6px 12px; border-radius: 30px; font-size: 0.85rem; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; }
    .p-badge.pending { background: #fef3c7; color: #d97706; }
    .p-badge.confirmed { background: #e0e7ff; color: #4338ca; }
    .p-badge.completed { background: #d1fae5; color: #059669; }
    .p-badge.cancelled { background: #fee2e2; color: #dc2626; }
    .p-date { color: #64748b; font-size: 0.95rem; }
    
    .btn-complaint { 
      padding: 8px 16px; border-radius: 8px; border: 1px solid #ef4444; background: transparent;
      color: #ef4444; font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: all 0.2s;
    }
    .btn-complaint:hover { background: #ef4444; color: white; }
    
    /* Utils */
    .w-100 { width: 100%; }
    .mt-4 { margin-top: 1.5rem; }
    .mt-5 { margin-top: 3rem; }
    .mb-4 { margin-bottom: 1.5rem; }
    .text-right { text-align: right; }
    .z-10 { z-index: 10; }
    .relative { position: relative; }

    .text-muted { color: #64748b; }
    .text-sm { font-size: 0.9rem; }

    @media (max-width: 768px) {
      .dash-nav { padding: 15px 20px; flex-direction: column; gap: 15px; }
      .brand-logo { font-size: 1.2rem; }
      .dash-glass-card { padding: 25px 20px; border-radius: 20px; }
      .section-title { font-size: 1.5rem; }
      .card-title { font-size: 1.2rem; }
      .rate-card { min-width: 150px; padding: 15px; }
      .r-icon { font-size: 2rem; width: 50px; height: 50px; }
      .r-price { font-size: 1.2rem; }
      .p-header { flex-direction: column; align-items: flex-start; gap: 10px; }
    }
  `]
})
export class CustomerDashboardComponent implements OnInit {
  scrapTypes: any[] = [];
  pickups: any[] = [];

  newPickup = {
    scrap_type_id: '',
    approx_weight_kg: 0,
    address: '',
    phone_number: '',
    scheduled_date: '',
    time_slot: '09:00 AM - 11:00 AM'
  };

  private apiUrl = '/api/v1';

  constructor(private http: HttpClient, private authService: AuthService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadRates();
    this.loadPickups();
  }

  loadRates() {
    this.http.get<any[]>(`${this.apiUrl}/scrap-types`).subscribe(res => {
      this.scrapTypes = res;
      if (this.scrapTypes.length > 0) {
        this.newPickup.scrap_type_id = this.scrapTypes[0].id;
      }
    });
  }

  loadPickups() {
    this.http.get<any[]>(`${this.apiUrl}/pickups/`).subscribe(res => {
      this.pickups = res || [];
      this.cdr.detectChanges();
    });
  }

  schedulePickup() {
    this.http.post(`${this.apiUrl}/pickups/`, this.newPickup).subscribe({
      next: () => {
        alert('Pickup scheduled successfully!');
        this.loadPickups();
        this.cdr.detectChanges();
      },
      error: (err) => alert('Failed to schedule: ' + err.message)
    });
  }

  complain(pickupId: string) {
    this.router.navigate(['/customer/complaints'], { queryParams: { pickup_id: pickupId } });
  }

  getStatusColor(status: string) {
    status = status.toLowerCase();
    if (status === 'pending') return '#f59e0b';
    if (status === 'completed') return '#10b981';
    if (status === 'cancelled') return '#ef4444';
    return '#64748b';
  }

  ratePickup(pickupId: string, rating: number) {
    this.http.post(`${this.apiUrl}/pickups/${pickupId}/rate`, {
      rating: rating,
      feedback: ""
    }).subscribe({
      next: () => {
        const pickup = this.pickups.find(p => p.id === pickupId);
        if (pickup) {
          pickup.rating = rating;
          this.cdr.detectChanges();
        }
      },
      error: () => alert('Failed to submit rating. Please try again.')
    });
  }

  getEmojiForScrapType(name: string): string {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('copper')) return '🔌';
    if (lowerName.includes('aluminium') || lowerName.includes('aluminum')) return '🥫';
    if (lowerName.includes('iron')) return '⚙️';
    if (lowerName.includes('brass')) return '🎺';
    if (lowerName.includes('paper')) return '📰';
    if (lowerName.includes('plastic')) return '🧴';
    return '📦';
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
