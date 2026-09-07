import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-support',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="glass-panel h-100">
      <div class="panel-header">
        <h3 class="panel-title">Customer Support</h3>
      </div>
      <div class="panel-body support-body">
        <div *ngIf="complaints.length === 0" class="empty-state">
          <span class="empty-icon">🎉</span>
          <p>No open complaints!</p>
        </div>
        <div class="complaints-list">
          <div *ngFor="let c of complaints" class="complaint-card">
            <div class="complaint-header">
              <div class="user-info">
                <div class="user-avatar">{{c.user?.name?.charAt(0) || 'U'}}</div>
                <div>
                  <div class="user-name">{{c.user?.name}}</div>
                  <div class="user-phone">{{c.user?.phone_number}}</div>
                </div>
              </div>
              <select class="status-select" [ngClass]="c.status.toLowerCase()" [ngModel]="c.status" (ngModelChange)="updateComplaintStatus(c.id, $event)">
                <option value="OPEN">Open</option>
                <option value="RESOLVED">Resolved</option>
              </select>
            </div>
            <p class="complaint-desc">{{c.description}}</p>
            <div class="complaint-footer">{{c.created_at | date:'medium'}}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; max-width: 1000px; margin: 0 auto; height: 100%; }
    /* Glass Panels */
    .glass-panel {
      background: white; border-radius: 24px; border: 1px solid #e2e8f0;
      box-shadow: 0 10px 30px rgba(0,0,0,0.03); overflow: hidden; display: flex; flex-direction: column;
    }
    .panel-header { padding: 25px 30px; border-bottom: 1px solid #f1f5f9; background: #fafafa; }
    .panel-title { margin: 0; font-size: 1.25rem; font-weight: 800; color: #0f172a; }
    .panel-body { padding: 30px; }
    .h-100 { height: 100%; }
    
    /* Complaints */
    .support-body { background: #f8fafc; overflow-y: auto; flex-grow: 1; }
    .complaints-list { display: flex; flex-direction: column; gap: 15px; }
    .complaint-card { background: white; padding: 20px; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); }
    .complaint-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
    .user-info { display: flex; align-items: center; gap: 12px; }
    .user-avatar { width: 40px; height: 40px; border-radius: 50%; background: #e2e8f0; color: #475569; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.1rem; }
    .user-name { font-weight: 700; color: #0f172a; }
    .user-phone { font-size: 0.85rem; color: #64748b; }
    .complaint-desc { color: #334155; font-size: 0.95rem; line-height: 1.5; margin-bottom: 15px; }
    .complaint-footer { font-size: 0.8rem; color: #94a3b8; font-weight: 500; }

    /* Selects & Badges */
    .status-select { padding: 6px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 700; border: none; outline: none; cursor: pointer; appearance: none; text-align: center; }
    .status-select.open { background: #fef3c7; color: #d97706; }
    .status-select.resolved { background: #d1fae5; color: #059669; }
    
    .empty-state { text-align: center; padding: 40px 20px; color: #64748b; font-weight: 600; }
    .empty-icon { font-size: 3rem; display: block; margin-bottom: 15px; opacity: 0.8; }

    @media (max-width: 768px) {
      .panel-header { padding: 15px 20px; }
      .panel-title { font-size: 1.1rem; }
      .panel-body { padding: 15px 20px; }
      .complaint-card { padding: 15px; }
      .complaint-header { flex-direction: column; align-items: flex-start; gap: 15px; }
    }
  `]
})
export class AdminSupportComponent implements OnInit {
  complaints: any[] = [];
  private apiUrl = '/api/v1';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.http.get<any[]>(`${this.apiUrl}/admin/complaints/`).subscribe(res => {
      this.complaints = res || [];
      this.cdr.detectChanges();
    });
  }

  updateComplaintStatus(id: string, newStatus: string) {
    this.http.put(`${this.apiUrl}/admin/complaints/${id}/status`, { status: newStatus })
      .subscribe(() => this.loadData());
  }
}
