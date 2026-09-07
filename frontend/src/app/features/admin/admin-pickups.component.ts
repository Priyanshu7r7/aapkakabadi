import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-pickups',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="glass-panel">
      <div class="panel-header d-flex justify-content-between align-items-center flex-wrap gap-3">
        <h3 class="panel-title">Pickups Schedule</h3>
        
        <div class="date-filters">
          <button class="filter-pill" [class.active]="filterType === 'all'" (click)="setFilter('all')">All Time</button>
          <button class="filter-pill" [class.active]="filterType === 'today'" (click)="setFilter('today')">Today</button>
          <button class="filter-pill" [class.active]="filterType === 'week'" (click)="setFilter('week')">This Week</button>
          <button class="filter-pill" [class.active]="filterType === 'month'" (click)="setFilter('month')">This Month</button>
          <button class="filter-pill" [class.active]="filterType === 'custom'" (click)="setFilter('custom')">📅 Custom</button>
        </div>
      </div>
      <div class="panel-body p-0">
        
        <!-- Custom Date Picker Row -->
        <div *ngIf="filterType === 'custom'" class="custom-date-row">
          <div class="d-flex align-items-center gap-2">
            <span class="text-sm fw-bold text-muted">From:</span>
            <input type="date" class="custom-input date-input" [(ngModel)]="customDateStart">
          </div>
          <div class="d-flex align-items-center gap-2">
            <span class="text-sm fw-bold text-muted">To:</span>
            <input type="date" class="custom-input date-input" [(ngModel)]="customDateEnd">
          </div>
        </div>

        <!-- Filter Summary Bar -->
        <div class="filtered-summary-bar">
          <div class="summary-badge bg-blue-100 text-blue-600">
            <span class="fs-icon">🚚</span> <strong>{{filteredPickups.length}}</strong> Pickups
          </div>
          <div class="summary-badge bg-purple-100 text-purple-600">
            <span class="fs-icon">⚖️</span> <strong>{{getTotalFilteredWeight()}} kg</strong> Material
          </div>
          <div class="summary-badge bg-amber-100 text-amber-600">
            <span class="fs-icon">⏳</span> <strong>{{getFilteredPending()}}</strong> Pending
          </div>
        </div>

        <div class="table-responsive">
          <table class="modern-table">
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>Customer Details</th>
                <th>Material & Weight</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngIf="filteredPickups.length === 0">
                <td colspan="5" class="text-center py-4 text-slate-500 fw-bold">No pickups found for the selected date range.</td>
              </tr>
              <tr *ngFor="let p of filteredPickups">
                <td>
                  <div class="fw-bold text-dark">{{p.scheduled_date | date}}</div>
                  <div class="text-muted text-sm">🕰️ {{p.time_slot}}</div>
                </td>
                <td>
                  <div class="user-info">
                  <div class="avatar">{{p.user?.name?.charAt(0) || 'U'}}</div>
                  <div>
                    <div class="name">{{p.user?.name}}</div>
                    <div class="phone">{{p.phone_number}}</div>
                    <div *ngIf="p.rating" class="rating-stars" title="{{p.rating}} out of 5 stars">
                      <span *ngFor="let star of [1,2,3,4,5]" [class.filled]="star <= p.rating">★</span>
                    </div>
                  </div>
                </div>
                </td>
                <td>
                  <div class="fw-bold text-dark">{{getEmojiForScrapType(p.scrap_type?.name || '')}} {{p.scrap_type?.name}}</div>
                  <div class="weight-badge">{{p.approx_weight_kg}} kg</div>
                </td>
                <td>
                  <span class="status-badge" [ngClass]="p.status.toLowerCase()">{{p.status}}</span>
                </td>
                <td>
                  <select class="action-select" [ngModel]="p.status" (ngModelChange)="updatePickupStatus(p.id, $event)">
                    <option value="PENDING">Set Pending</option>
                    <option value="CONFIRMED">Confirm Pickup</option>
                    <option value="COMPLETED">Mark Completed</option>
                    <option value="CANCELLED">Cancel Pickup</option>
                  </select>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; max-width: 1200px; margin: 0 auto; }
    /* Glass Panels */
    .glass-panel {
      background: white; border-radius: 24px; border: 1px solid #e2e8f0;
      box-shadow: 0 10px 30px rgba(0,0,0,0.03); overflow: hidden; display: flex; flex-direction: column;
    }
    .panel-header { padding: 25px 30px; border-bottom: 1px solid #f1f5f9; background: #fafafa; }
    .panel-title { margin: 0; font-size: 1.25rem; font-weight: 800; color: #0f172a; }
    .panel-body { padding: 30px; }
    .p-0 { padding: 0 !important; }

    /* Date Filters & Summary */
    .date-filters { display: flex; gap: 8px; flex-wrap: wrap; }
    .filter-pill { padding: 8px 16px; border-radius: 20px; border: 1px solid #cbd5e1; background: white; color: #475569; font-weight: 600; font-size: 0.85rem; cursor: pointer; transition: all 0.2s; }
    .filter-pill:hover { border-color: #94a3b8; background: #f8fafc; }
    .filter-pill.active { background: #0f172a; color: white; border-color: #0f172a; box-shadow: 0 4px 10px rgba(15, 23, 42, 0.2); }
    
    .custom-date-row { background: #f8fafc; padding: 15px 30px; border-bottom: 1px solid #e2e8f0; display: flex; gap: 20px; align-items: center; }
    .date-input { padding: 8px 12px !important; font-size: 0.9rem !important; }
    .custom-input { border-radius: 10px; border: 1px solid #cbd5e1; outline: none; transition: border-color 0.2s; }
    .custom-input:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1); }

    .filtered-summary-bar { background: white; padding: 15px 30px; border-bottom: 1px solid #e2e8f0; display: flex; gap: 15px; flex-wrap: wrap; }
    .summary-badge { padding: 8px 16px; border-radius: 12px; font-size: 0.9rem; display: flex; align-items: center; gap: 8px; }
    .fs-icon { font-size: 1.1rem; }
    .bg-blue-100 { background: #dbeafe; } .text-blue-600 { color: #2563eb; }
    .bg-purple-100 { background: #f3e8ff; } .text-purple-600 { color: #9333ea; }
    .bg-amber-100 { background: #fef3c7; } .text-amber-600 { color: #d97706; }

    .user-info { display: flex; align-items: center; gap: 12px; }
    .avatar { width: 40px; height: 40px; border-radius: 12px; background: #e2e8f0; color: #475569; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.1rem; }
    .name { font-weight: 700; color: #0f172a; }
    .phone { font-size: 0.85rem; color: #64748b; }
    .rating-stars { color: #cbd5e1; font-size: 0.9rem; margin-top: 2px; }
    .rating-stars span.filled { color: #fbbf24; }
    
    .type-info { display: flex; align-items: center; gap: 10px; }

    /* Modern Table */
    .table-responsive { overflow-x: auto; }
    .modern-table { width: 100%; border-collapse: collapse; }
    .modern-table th { padding: 20px 30px; text-align: left; background: #fafafa; color: #64748b; font-weight: 700; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #e2e8f0; }
    .modern-table td { padding: 20px 30px; border-bottom: 1px solid #f1f5f9; vertical-align: middle; }
    .modern-table tr:last-child td { border-bottom: none; }
    .modern-table tr:hover td { background: #f8fafc; }
    
    .action-select { padding: 8px 12px; border-radius: 10px; border: 1px solid #cbd5e1; background: white; font-weight: 600; color: #334155; outline: none; cursor: pointer; }
    .action-select:focus { border-color: #3b82f6; }

    /* Badges */
    .status-badge { padding: 6px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; display: inline-block; }
    .status-badge.pending { background: #fef3c7; color: #d97706; }
    .status-badge.confirmed { background: #e0e7ff; color: #4338ca; }
    .status-badge.completed { background: #d1fae5; color: #059669; }
    .status-badge.cancelled { background: #fee2e2; color: #dc2626; }
    
    .weight-badge { display: inline-block; padding: 4px 8px; background: #f1f5f9; border-radius: 6px; font-size: 0.8rem; font-weight: 700; color: #475569; margin-top: 5px; }

    /* Utils */
    .fw-bold { font-weight: 700; }
    .text-dark { color: #0f172a; }
    .text-muted { color: #64748b; }
    .text-sm { font-size: 0.85rem; }
    .text-slate-500 { color: #64748b; }
    .d-flex { display: flex; }
    .gap-2 { gap: 0.5rem; }
    .gap-3 { gap: 1rem; }
    .align-items-center { align-items: center; }
    .justify-content-between { justify-content: space-between; }
    .text-center { text-align: center; }
    .py-4 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
    .flex-wrap { flex-wrap: wrap; }

    @media (max-width: 768px) {
      .panel-header { padding: 15px 20px; }
      .panel-title { font-size: 1.1rem; }
      .panel-body { padding: 0; }
      .date-filters { flex-direction: column; gap: 5px; width: 100%; }
      .filter-pill { width: 100%; text-align: center; padding: 10px; }
      .custom-date-row { flex-direction: column; padding: 15px 20px; align-items: flex-start; }
      .filtered-summary-bar { padding: 15px 20px; flex-direction: column; gap: 10px; }
      .summary-badge { width: 100%; }
      .modern-table th, .modern-table td { padding: 15px 20px; font-size: 0.9rem; }
    }
  `]
})
export class AdminPickupsComponent implements OnInit {
  pickups: any[] = [];
  private apiUrl = '/api/v1';

  // Filter State
  filterType: 'all' | 'today' | 'week' | 'month' | 'custom' = 'all';
  customDateStart: string = '';
  customDateEnd: string = '';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.http.get<any[]>(`${this.apiUrl}/admin/pickups/`).subscribe(res => {
      this.pickups = res || [];
      this.cdr.detectChanges();
    });
  }

  setFilter(type: 'all' | 'today' | 'week' | 'month' | 'custom') {
    this.filterType = type;
  }

  get filteredPickups(): any[] {
    if (this.filterType === 'all') return this.pickups;
    
    const now = new Date();
    return this.pickups.filter(p => {
      const pDate = new Date(p.scheduled_date);
      
      if (this.filterType === 'today') {
        return pDate.toDateString() === now.toDateString();
      }
      if (this.filterType === 'week') {
        const weekAgo = new Date();
        weekAgo.setDate(now.getDate() - 7);
        return pDate >= weekAgo && pDate <= now;
      }
      if (this.filterType === 'month') {
        return pDate.getMonth() === now.getMonth() && pDate.getFullYear() === now.getFullYear();
      }
      if (this.filterType === 'custom') {
        if (!this.customDateStart) return true;
        const start = new Date(this.customDateStart);
        start.setHours(0,0,0,0);
        let end = this.customDateEnd ? new Date(this.customDateEnd) : new Date(this.customDateStart);
        end.setHours(23, 59, 59, 999);
        return pDate >= start && pDate <= end;
      }
      return true;
    });
  }

  getTotalFilteredWeight(): number {
    return this.filteredPickups.reduce((acc, p) => acc + (Number(p.approx_weight_kg) || 0), 0);
  }

  getFilteredPending(): number {
    return this.filteredPickups.filter(p => p.status === 'PENDING').length;
  }

  updatePickupStatus(id: string, newStatus: string) {
    this.http.put(`${this.apiUrl}/admin/pickups/${id}/status`, { status: newStatus })
      .subscribe(() => this.loadData());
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
}
