import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-scrap-rates',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-page-header">
      <h2 class="page-title">Scrap Rates</h2>
      <p class="page-subtitle">Manage pricing for different scrap materials</p>
    </div>

    <!-- Add New Material Section -->
    <div class="glass-panel add-material-panel mb-4">
      <div class="panel-body">
        <div class="add-material-form">
          <div class="input-group flex-2">
            <label>Material Name</label>
            <div class="input-wrapper">
              <span class="icon">🏷️</span>
              <input type="text" class="custom-input" placeholder="e.g. Copper, Iron, Newspaper" [(ngModel)]="newScrapType.name">
            </div>
          </div>
          <div class="input-group flex-1">
            <label>Rate per Kg</label>
            <div class="input-wrapper">
              <span class="icon">₹</span>
              <input type="number" class="custom-input" placeholder="0.00" [(ngModel)]="newScrapType.rate">
            </div>
          </div>
          <div class="input-group submit-group">
            <button class="btn btn-primary w-100 mt-auto" (click)="addScrapType()">
              + Add Material
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Active Rates List -->
    <div class="glass-panel">
      <div class="panel-header">
        <h3 class="panel-title">Active Scrap Rates</h3>
      </div>
      <div class="panel-body">
        <div *ngIf="isLoading" class="fade-in" style="text-align: center; padding: 40px 20px;">
          <div class="spinner"></div>
          <h4 style="margin:0 0 10px 0; font-size:1.1rem; color: #475569;">Loading Rates...</h4>
        </div>

        <div *ngIf="!isLoading && scrapTypes.length === 0" class="empty-state fade-in">
          <div class="empty-illustration">📭</div>
          <h4>No Scrap Rates Found</h4>
          <p>You haven't added any scrap materials yet. Use the form above to add your first material.</p>
        </div>

        <div class="rates-grid fade-in" *ngIf="!isLoading && scrapTypes.length > 0">
          <div *ngFor="let rate of scrapTypes" class="rate-card hover-effect">
            <div class="rate-card-header">
              <div class="material-info">
                <div class="material-icon">{{getEmojiForScrapType(rate.name)}}</div>
                <h4 class="material-name">{{rate.name}}</h4>
              </div>
              <button class="icon-btn delete-icon" (click)="deleteScrapType(rate.id)" title="Delete Material">
                🗑️
              </button>
            </div>
            
            <div class="rate-card-body">
              <div class="price-input-group">
                <span class="currency">₹</span>
                <input type="number" class="price-input" [(ngModel)]="rate.current_rate_per_kg">
                <span class="unit">/ kg</span>
              </div>
              <button class="btn btn-sm btn-success w-100" (click)="updateRate(rate)">
                Save Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; max-width: 1000px; margin: 0 auto; }
    
    .admin-page-header { margin-bottom: 24px; }
    .page-title { font-size: 2rem; font-weight: 800; color: #0f172a; margin-bottom: 4px; }
    .page-subtitle { color: #64748b; font-size: 1.1rem; margin: 0; }
    
    .mb-4 { margin-bottom: 24px; }
    .w-100 { width: 100%; }
    .mt-auto { margin-top: auto; }

    /* Glass Panels */
    .glass-panel {
      background: white; border-radius: 20px; border: 1px solid #e2e8f0;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
      overflow: hidden; display: flex; flex-direction: column;
    }
    .panel-header { padding: 20px 24px; border-bottom: 1px solid #f1f5f9; background: #fafafa; }
    .panel-title { margin: 0; font-size: 1.25rem; font-weight: 700; color: #1e293b; }
    .panel-body { padding: 24px; }
    
    /* Add Material Form */
    .add-material-form {
      display: flex; gap: 20px; align-items: flex-end; flex-wrap: wrap;
    }
    .input-group { display: flex; flex-direction: column; gap: 8px; }
    .flex-2 { flex: 2; min-width: 250px; }
    .flex-1 { flex: 1; min-width: 150px; }
    .submit-group { flex: 1; min-width: 150px; }
    
    .input-group label { font-size: 0.9rem; font-weight: 600; color: #475569; }
    .input-wrapper { position: relative; display: flex; align-items: center; }
    .input-wrapper .icon { position: absolute; left: 16px; font-size: 1.1rem; color: #94a3b8; }
    
    .custom-input {
      width: 100%; padding: 12px 16px 12px 45px; border-radius: 12px;
      border: 1px solid #cbd5e1; font-size: 1rem; color: #0f172a;
      transition: all 0.2s ease; background: #f8fafc;
    }
    .custom-input:focus {
      background: white; border-color: #10b981; outline: none;
      box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
    }

    /* Buttons */
    .btn { padding: 12px 24px; border-radius: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; border: none; text-align: center; }
    .btn-primary { background: #0f172a; color: white; }
    .btn-primary:hover { background: #10b981; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2); }
    .btn-success { background: #d1fae5; color: #065f46; }
    .btn-success:hover { background: #10b981; color: white; }
    .btn-sm { padding: 10px 16px; font-size: 0.95rem; }
    
    .icon-btn { background: none; border: none; cursor: pointer; opacity: 0.5; transition: 0.2s; font-size: 1.2rem; padding: 4px; }
    .icon-btn:hover { opacity: 1; transform: scale(1.1); }
    
    /* Empty State */
    .empty-state { text-align: center; padding: 60px 20px; }
    .empty-illustration { font-size: 4rem; margin-bottom: 16px; opacity: 0.8; }
    .empty-state h4 { margin: 0 0 8px; font-size: 1.25rem; color: #1e293b; }
    .empty-state p { margin: 0; color: #64748b; max-width: 400px; margin: 0 auto; }

    /* Rates Grid */
    .rates-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px;
    }
    .rate-card {
      background: white; border: 1px solid #e2e8f0; border-radius: 16px;
      padding: 20px; transition: all 0.2s; display: flex; flex-direction: column; gap: 16px;
    }
    .hover-effect:hover {
      border-color: #cbd5e1; box-shadow: 0 10px 25px rgba(0,0,0,0.05); transform: translateY(-4px);
    }
    
    .rate-card-header { display: flex; justify-content: space-between; align-items: center; }
    .material-info { display: flex; align-items: center; gap: 12px; }
    .material-icon { width: 40px; height: 40px; background: #f1f5f9; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
    .material-name { margin: 0; font-size: 1.1rem; font-weight: 700; color: #0f172a; text-transform: capitalize; }
    
    .rate-card-body { display: flex; flex-direction: column; gap: 12px; }
    .price-input-group {
      display: flex; align-items: center; background: #f8fafc; border: 1px solid #e2e8f0;
      border-radius: 12px; padding: 4px 12px; overflow: hidden;
    }
    .price-input-group:focus-within { border-color: #10b981; background: white; box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1); }
    
    .currency { color: #64748b; font-weight: 600; font-size: 1.1rem; }
    .price-input {
      flex: 1; border: none; background: transparent; padding: 10px;
      font-size: 1.2rem; font-weight: 700; color: #0f172a; text-align: center; outline: none;
      -moz-appearance: textfield;
    }
    .price-input::-webkit-outer-spin-button, .price-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
    .unit { color: #94a3b8; font-size: 0.9rem; font-weight: 600; }

    @media (max-width: 768px) {
      .add-material-form { flex-direction: column; align-items: stretch; }
      .input-group { min-width: 100%; }
      .rates-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class AdminScrapRatesComponent implements OnInit {
  scrapTypes: any[] = [];
  isLoading: boolean = true;
  newScrapType = { name: '', rate: 0 };
  private apiUrl = '/api/v1';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.isLoading = true;
    this.http.get<any[]>(`${this.apiUrl}/scrap-types?t=${new Date().getTime()}`).subscribe(res => {
      this.scrapTypes = res || [];
      this.isLoading = false;
      this.cdr.detectChanges();
    });
  }

  updateRate(rateObj: any) {
    this.http.put(`${this.apiUrl}/admin/scrap-types/${rateObj.id}/rate`, { rate: rateObj.current_rate_per_kg })
      .subscribe({
        next: () => {
          alert('Rate updated!');
          this.cdr.detectChanges();
        },
        error: (err) => {
          alert('Failed to update rate: ' + err.message);
          this.cdr.detectChanges();
        }
      });
  }

  addScrapType() {
    if (!this.newScrapType.name || !this.newScrapType.rate) return;
    this.http.post(`${this.apiUrl}/admin/scrap-types/`, this.newScrapType)
      .subscribe({
        next: () => {
          alert('Scrap type added');
          this.newScrapType = { name: '', rate: 0 };
          this.loadData();
          this.cdr.detectChanges();
        },
        error: (err) => {
          alert('Failed to add scrap type: ' + (err.error?.error || err.message));
          this.cdr.detectChanges();
        }
      });
  }

  deleteScrapType(id: string) {
    if (confirm('Are you sure you want to delete this scrap type?')) {
      this.http.delete(`${this.apiUrl}/admin/scrap-types/${id}`)
        .subscribe({
          next: () => {
            alert('Scrap type deleted!');
            this.loadData();
            this.cdr.detectChanges();
          },
          error: (err) => {
            alert('Failed to delete scrap type. It might be used in an existing pickup.');
            this.cdr.detectChanges();
          }
        });
    }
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
