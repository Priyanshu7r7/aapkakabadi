import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="admin-layout">
      <!-- Sidebar -->
      <div class="sidebar-overlay" *ngIf="isSidebarOpen" (click)="toggleSidebar()"></div>
      <aside class="admin-sidebar" [class.open]="isSidebarOpen">
        <div class="sidebar-header">
          <div class="logo-icon">🔒</div>
          <span>Aapka<strong>Admin</strong></span>
          <button class="btn-close-sidebar" (click)="toggleSidebar()">✕</button>
        </div>
        <ul class="sidebar-nav">
          <li routerLink="/admin/overview" routerLinkActive="active" (click)="closeSidebarOnMobile()"><span class="icon">📊</span> Dashboard</li>
          <li routerLink="/admin/scrap-rates" routerLinkActive="active" (click)="closeSidebarOnMobile()"><span class="icon">♻️</span> Scrap Rates</li>
          <li routerLink="/admin/pickups" routerLinkActive="active" (click)="closeSidebarOnMobile()"><span class="icon">🚚</span> Pickups</li>
          <li routerLink="/admin/support" routerLinkActive="active" (click)="closeSidebarOnMobile()"><span class="icon">🎧</span> Support</li>
        </ul>
        <div class="sidebar-footer">
          <button class="btn-logout-sidebar" (click)="logout()">
            <span class="icon">🚪</span> Sign Out
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="admin-main">
        <header class="main-header">
          <div style="display: flex; align-items: center; gap: 15px;">
            <button class="btn-hamburger" (click)="toggleSidebar()">☰</button>
            <div>
              <h1 class="header-title">Super Admin Portal</h1>
              <p class="header-subtitle">Welcome back to the Control Center.</p>
            </div>
          </div>
          <div class="header-actions">
            <div class="admin-avatar">SA</div>
          </div>
        </header>

        <div class="content-padding">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  styles: [`
    :host { display: block; font-family: 'Inter', system-ui, sans-serif; }
    
    /* Layout */
    .admin-layout { display: flex; height: 100vh; background-color: #f1f5f9; overflow: hidden; }
    
    /* Sidebar */
    .admin-sidebar {
      width: 280px; background: #0f172a; color: white; display: flex; flex-direction: column;
      flex-shrink: 0; transition: all 0.3s ease;
    }
    .sidebar-header {
      padding: 30px 20px; display: flex; align-items: center; gap: 12px; font-size: 1.5rem;
      border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 20px;
    }
    .sidebar-header strong { font-weight: 800; color: #38bdf8; }
    .sidebar-header .logo-icon { width: 40px; height: 40px; background: #ef4444; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
    
    .sidebar-nav { list-style: none; padding: 0 15px; margin: 0; flex-grow: 1; }
    .sidebar-nav li {
      padding: 15px 20px; margin-bottom: 5px; border-radius: 12px; cursor: pointer;
      color: #94a3b8; font-weight: 600; display: flex; align-items: center; gap: 15px;
      transition: all 0.2s; outline: none; text-decoration: none;
    }
    .sidebar-nav li:hover { background: rgba(255,255,255,0.05); color: white; }
    .sidebar-nav li.active { background: #38bdf8; color: #0f172a; }
    
    .sidebar-footer { padding: 20px; border-top: 1px solid rgba(255,255,255,0.1); }
    .btn-logout-sidebar {
      width: 100%; padding: 15px; background: rgba(239, 68, 68, 0.1); color: #ef4444;
      border: 1px solid rgba(239, 68, 68, 0.2); border-radius: 12px; font-weight: 700;
      cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px;
      transition: all 0.2s;
    }
    .btn-logout-sidebar:hover { background: #ef4444; color: white; }

    /* Main Content */
    .admin-main { flex-grow: 1; overflow-y: auto; display: flex; flex-direction: column; }
    
    .main-header {
      background: white; padding: 25px 40px; display: flex; justify-content: space-between;
      align-items: center; border-bottom: 1px solid #e2e8f0; position: sticky; top: 0; z-index: 50;
    }
    .header-title { font-size: 1.8rem; font-weight: 800; color: #0f172a; margin: 0 0 5px 0; }
    .header-subtitle { color: #64748b; margin: 0; font-size: 0.95rem; }
    
    .admin-avatar {
      width: 45px; height: 45px; background: linear-gradient(135deg, #38bdf8, #2563eb);
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      color: white; font-weight: 800; font-size: 1.2rem; box-shadow: 0 4px 10px rgba(56, 189, 248, 0.3);
    }

    .content-padding { padding: 40px; max-width: 1600px; margin: 0 auto; width: 100%; box-sizing: border-box; }
    
    .btn-hamburger { display: none; background: transparent; border: none; font-size: 1.8rem; cursor: pointer; color: #0f172a; padding: 0; }
    .btn-close-sidebar { display: none; background: transparent; border: none; font-size: 1.5rem; cursor: pointer; color: white; padding: 0; margin-left: auto; }
    .sidebar-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 100; }
    
    @media (max-width: 900px) {
      .btn-hamburger { display: block; }
      .btn-close-sidebar { display: block; }
      .admin-sidebar { position: fixed; top: 0; bottom: 0; left: -280px; z-index: 101; box-shadow: 5px 0 15px rgba(0,0,0,0.1); }
      .admin-sidebar.open { left: 0; }
      .sidebar-overlay { display: block; }
      .main-header { padding: 20px; }
      .header-title { font-size: 1.4rem; }
      .header-subtitle { font-size: 0.85rem; }
      .content-padding { padding: 20px; }
    }
  `]
})
export class AdminLayoutComponent {
  isSidebarOpen = false;

  constructor(private authService: AuthService, private router: Router) {}

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  
  closeSidebarOnMobile() {
    if (window.innerWidth <= 900) {
      this.isSidebarOpen = false;
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
