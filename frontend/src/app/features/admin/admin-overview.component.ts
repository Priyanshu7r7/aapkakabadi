import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-overview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Stats Row -->
    <div class="stats-grid mb-4">
      <div class="stat-card">
        <div class="stat-icon bg-blue-100 text-blue-600">📦</div>
        <div class="stat-details">
          <p class="stat-label">Total Pickups</p>
          <h3 class="stat-value">{{pickups.length}}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon bg-green-100 text-green-600">✅</div>
        <div class="stat-details">
          <p class="stat-label">Completed Pickups</p>
          <h3 class="stat-value">{{getCompletedPickups()}}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon bg-red-100 text-red-600">🎧</div>
        <div class="stat-details">
          <p class="stat-label">Open Complaints</p>
          <h3 class="stat-value">{{getOpenComplaints()}}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon bg-purple-100 text-purple-600">♻️</div>
        <div class="stat-details">
          <p class="stat-label">Active Scrap Types</p>
          <h3 class="stat-value">{{scrapTypes.length}}</h3>
        </div>
      </div>
    </div>
    
    <div class="welcome-box">
      <h2>Welcome to the Aapka Kabadi Admin Panel</h2>
      <p>Use the sidebar to manage your scrap rates, view pickup schedules, and handle customer complaints.</p>
      <div class="illustration">🎉</div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    /* Stats Grid */
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
    .stat-card {
      background: white; border-radius: 20px; padding: 25px; display: flex; align-items: center; gap: 20px;
      border: 1px solid #e2e8f0; box-shadow: 0 10px 25px rgba(0,0,0,0.02); transition: transform 0.2s;
    }
    .stat-card:hover { transform: translateY(-3px); box-shadow: 0 15px 35px rgba(0,0,0,0.04); }
    .stat-icon { width: 60px; height: 60px; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; }
    .bg-blue-100 { background: #dbeafe; } .text-blue-600 { color: #2563eb; }
    .bg-green-100 { background: #d1fae5; } .text-green-600 { color: #16a34a; }
    .bg-red-100 { background: #fee2e2; } .text-red-600 { color: #dc2626; }
    .bg-purple-100 { background: #f3e8ff; } .text-purple-600 { color: #9333ea; }
    .stat-label { color: #64748b; font-size: 0.9rem; font-weight: 600; margin: 0 0 5px 0; text-transform: uppercase; letter-spacing: 0.5px; }
    .stat-value { color: #0f172a; font-size: 1.8rem; font-weight: 800; margin: 0; }
    .mb-4 { margin-bottom: 1.5rem; }

    .welcome-box {
      margin-top: 40px; background: white; padding: 40px; border-radius: 20px; text-align: center;
      border: 1px solid #e2e8f0; box-shadow: 0 10px 25px rgba(0,0,0,0.02);
    }
    .welcome-box h2 { font-size: 1.5rem; color: #0f172a; margin-bottom: 10px; font-weight: 800; }
    .welcome-box p { color: #64748b; font-size: 1.1rem; }
    .illustration { font-size: 4rem; margin-top: 20px; }

    @media (max-width: 768px) {
      .stat-card { padding: 20px; flex-direction: column; align-items: flex-start; gap: 10px; }
      .stat-icon { width: 45px; height: 45px; font-size: 1.2rem; }
      .welcome-box { padding: 20px; margin-top: 20px; }
      .welcome-box h2 { font-size: 1.2rem; }
    }
  `]
})
export class AdminOverviewComponent implements OnInit {
  scrapTypes: any[] = [];
  pickups: any[] = [];
  complaints: any[] = [];
  private apiUrl = '/api/v1';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>(`${this.apiUrl}/scrap-types`).subscribe(res => this.scrapTypes = res || []);
    this.http.get<any[]>(`${this.apiUrl}/admin/pickups/`).subscribe(res => this.pickups = res || []);
    this.http.get<any[]>(`${this.apiUrl}/admin/complaints/`).subscribe(res => this.complaints = res || []);
  }

  getCompletedPickups(): number {
    return this.pickups.filter(p => p.status === 'COMPLETED').length;
  }

  getOpenComplaints(): number {
    return this.complaints.filter(c => c.status === 'OPEN').length;
  }
}
