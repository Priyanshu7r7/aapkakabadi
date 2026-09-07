import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-wrapper">
      <div class="color-blob blob-green"></div>
      <div class="color-blob blob-mint"></div>
      
      <div class="login-glass-card">
        <div class="brand-logo" (click)="goHome()" style="cursor: pointer;">
          <div class="logo-icon">♻</div>
          <span>Aapka<strong>Kabadi</strong></span>
        </div>
        
        <div *ngIf="isLogin">
          <h3 class="form-title">Welcome Back</h3>
          <div class="custom-input-group">
            <label class="custom-label">Phone Number</label>
            <input type="text" class="custom-input" [(ngModel)]="phone" placeholder="e.g. 9876543210">
          </div>
          <div class="custom-input-group">
            <label class="custom-label">Password</label>
            <input type="password" class="custom-input" [(ngModel)]="password" placeholder="Enter your password">
          </div>
          <button class="btn-login" (click)="login()">Login to Dashboard</button>
          
          <a class="toggle-link" (click)="toggleMode()">New to Aapka Kabadi? <span>Create an account</span></a>
        </div>

        <div *ngIf="!isLogin">
          <h3 class="form-title">Create Account</h3>
          <div class="custom-input-group" style="margin-bottom: 15px;">
            <label class="custom-label">Full Name</label>
            <input type="text" class="custom-input" [(ngModel)]="name" placeholder="e.g. Amit Kumar">
          </div>
          <div class="custom-input-group" style="margin-bottom: 15px;">
            <label class="custom-label">Phone Number</label>
            <input type="text" class="custom-input" [(ngModel)]="phone" placeholder="e.g. 9876543210">
          </div>
          <div class="custom-input-group" style="margin-bottom: 15px;">
            <label class="custom-label">Pickup Address (Bihar Sharif)</label>
            <input type="text" class="custom-input" [(ngModel)]="address" placeholder="House/Flat No, Street">
          </div>
          <div class="custom-input-group">
            <label class="custom-label">Password</label>
            <input type="password" class="custom-input" [(ngModel)]="password" placeholder="Create a strong password">
          </div>
          <button class="btn-login" (click)="register()">Join Now</button>
          
          <a class="toggle-link" (click)="toggleMode()">Already a member? <span>Log in here</span></a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Login Page Specific Styles */
    .login-wrapper {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f8fafc;
      position: relative;
      overflow: hidden;
      padding: 20px;
      box-sizing: border-box;
    }
    
    /* Liquid Background Elements */
    .color-blob {
      position: absolute; border-radius: 50%; filter: blur(100px); opacity: 0.6;
      animation: drift 20s infinite alternate ease-in-out;
      pointer-events: none;
    }
    .blob-green { width: 800px; height: 800px; background: rgba(16,185,129,0.15); top: -200px; left: -200px; }
    .blob-mint { width: 600px; height: 600px; background: rgba(52,211,153,0.15); bottom: -100px; right: -100px; animation-delay: -5s; }
    
    @keyframes drift { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(50px, -50px) scale(1.1); } }

    .login-glass-card {
      background: rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(25px);
      border: 1px solid rgba(255,255,255,1);
      border-radius: 32px;
      padding: 50px 40px;
      width: 100%;
      max-width: 450px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.05), inset 0 2px 0 rgba(255,255,255,0.8);
      position: relative;
      z-index: 10;
      animation: slideUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
      box-sizing: border-box;
    }
    
    @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

    .brand-logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-size: 2rem;
      color: #0f172a;
      margin-bottom: 40px;
    }
    .brand-logo strong { font-weight: 800; }
    .logo-icon {
      width: 45px; height: 45px;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.5rem;
      box-shadow: 0 10px 20px rgba(16,185,129,0.3);
    }

    .form-title {
      font-size: 1.8rem;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 30px;
      text-align: center;
    }

    .custom-input-group {
      margin-bottom: 25px;
      text-align: left;
    }
    .custom-label {
      display: block;
      font-size: 0.95rem;
      font-weight: 700;
      color: #475569;
      margin-bottom: 10px;
    }
    .custom-input {
      width: 100%;
      padding: 16px 20px;
      border-radius: 16px;
      border: 2px solid rgba(0,0,0,0.05);
      background: rgba(255,255,255,0.9);
      font-size: 1rem;
      color: #0f172a;
      transition: all 0.3s;
      box-sizing: border-box;
    }
    .custom-input:focus {
      outline: none;
      border-color: #10b981;
      box-shadow: 0 0 0 4px rgba(16,185,129,0.1);
      background: white;
    }
    
    .btn-login {
      width: 100%;
      padding: 18px;
      border-radius: 16px;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white;
      font-size: 1.1rem;
      font-weight: 800;
      border: none;
      cursor: pointer;
      box-shadow: 0 10px 30px rgba(16,185,129,0.3);
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      margin-top: 10px;
      box-sizing: border-box;
    }
    .btn-login:hover {
      transform: translateY(-3px);
      box-shadow: 0 15px 35px rgba(16,185,129,0.4);
    }
    
    .toggle-link {
      display: block;
      text-align: center;
      margin-top: 30px;
      color: #64748b;
      font-weight: 600;
      cursor: pointer;
      transition: color 0.2s;
    }
    .toggle-link span {
      color: #10b981;
      font-weight: 700;
    }
    .toggle-link:hover span {
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .login-glass-card { padding: 30px 20px; }
      .form-title { font-size: 1.8rem; }
      .brand-logo { font-size: 1.2rem; }
      .btn-login { padding: 14px; font-size: 1rem; }
      .custom-input { padding: 12px 15px; }
    }
  `]
})
export class LoginComponent implements OnInit {
  isLogin = true;

  phone = '';
  password = '';
  name = '';
  address = '';

  constructor(private authService: AuthService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['mode'] === 'register') {
        this.isLogin = false;
      }
    });
  }

  goHome() {
    this.router.navigate(['/']);
  }

  toggleMode() {
    this.isLogin = !this.isLogin;
  }

  login() {
    this.authService.login(this.phone, this.password).subscribe({
      next: (res) => {
        const role = this.authService.getRole();
        if (role === 'ADMIN') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/customer']);
        }
      },
      error: (err) => alert('Login failed: ' + (err.error?.error || err.message))
    });
  }

  register() {
    this.authService.register({
      name: this.name,
      phone_number: this.phone,
      address: this.address,
      password: this.password
    }).subscribe({
      next: () => {
        alert('Registration successful! You can now login.');
        this.isLogin = true;
      },
      error: (err) => alert('Registration failed: ' + (err.error?.error || err.message))
    });
  }
}
