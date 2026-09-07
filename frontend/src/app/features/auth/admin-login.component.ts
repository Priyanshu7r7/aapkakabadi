import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-login-wrapper">
      <div class="admin-glass-card">
        <div class="brand-logo" (click)="goHome()" style="cursor: pointer;">
          <div class="logo-icon">🔒</div>
          <span>Aapka<strong>Admin</strong></span>
        </div>
        
        <h3 class="form-title">Super Admin Portal</h3>
        <p class="subtitle">Enter your credentials to access the management dashboard.</p>
        
        <div class="custom-input-group">
          <label class="custom-label">Email Address</label>
          <input type="text" class="custom-input" [(ngModel)]="email" placeholder="admin@aapkakabadi.com">
        </div>
        
        <div class="custom-input-group">
          <label class="custom-label">Password</label>
          <input type="password" class="custom-input" [(ngModel)]="password" placeholder="Admin Password">
        </div>
        
        <button class="btn-admin-login" (click)="login()">Access Dashboard</button>
      </div>
    </div>
  `,
  styles: [`
    .admin-login-wrapper {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0f172a; /* Dark theme for admin */
      position: relative;
      padding: 20px;
      box-sizing: border-box;
    }

    .admin-glass-card {
      background: rgba(30, 41, 59, 0.8);
      backdrop-filter: blur(25px);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 24px;
      padding: 50px 40px;
      width: 100%;
      max-width: 450px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.5);
      position: relative;
      z-index: 10;
      box-sizing: border-box;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-size: 2rem;
      color: white;
      margin-bottom: 20px;
    }
    .brand-logo strong { font-weight: 800; }
    .logo-icon {
      width: 45px; height: 45px;
      background: #ef4444; /* Red/Alert theme for admin lock */
      color: white; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.5rem;
      box-shadow: 0 10px 20px rgba(239,68,68,0.3);
    }

    .form-title {
      font-size: 1.6rem;
      font-weight: 800;
      color: white;
      margin-bottom: 10px;
      text-align: center;
    }

    .subtitle {
      text-align: center;
      color: #94a3b8;
      margin-bottom: 30px;
      font-size: 0.95rem;
    }

    .custom-input-group {
      margin-bottom: 25px;
      text-align: left;
    }
    .custom-label {
      display: block;
      font-size: 0.95rem;
      font-weight: 700;
      color: #94a3b8;
      margin-bottom: 10px;
    }
    .custom-input {
      width: 100%;
      padding: 16px 20px;
      border-radius: 12px;
      border: 2px solid rgba(255,255,255,0.05);
      background: rgba(15,23,42,0.8);
      font-size: 1rem;
      color: white;
      transition: all 0.3s;
      box-sizing: border-box;
    }
    .custom-input:focus {
      outline: none;
      border-color: #ef4444;
      background: #0f172a;
    }
    
    .btn-admin-login {
      width: 100%;
      padding: 18px;
      border-radius: 12px;
      background: #ef4444;
      color: white;
      font-size: 1.1rem;
      font-weight: 800;
      border: none;
      cursor: pointer;
      box-shadow: 0 10px 30px rgba(239,68,68,0.3);
      transition: all 0.3s;
      margin-top: 10px;
      box-sizing: border-box;
    }
    .btn-admin-login:hover {
      transform: translateY(-3px);
      box-shadow: 0 15px 35px rgba(239,68,68,0.4);
    }

    @media (max-width: 768px) {
      .admin-glass-card { padding: 30px 20px; }
      .brand-logo { font-size: 1.5rem; }
      .form-title { font-size: 1.4rem; }
      .btn-admin-login { padding: 14px; font-size: 1rem; }
      .custom-input { padding: 12px 15px; }
    }
  `]
})
export class AdminLoginComponent {
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  goHome() {
    this.router.navigate(['/']);
  }

  login() {
    // We pass the email to authService.login, which the backend now treats as the identifier
    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        const role = this.authService.getRole();
        if (role === 'ADMIN') {
          this.router.navigate(['/admin']);
        } else {
          // Force logout if not admin
          this.authService.logout();
          alert('Access Denied: You do not have Super Admin privileges.');
        }
      },
      error: (err) => alert('Login failed: ' + (err.error?.error || err.message))
    });
  }
}
