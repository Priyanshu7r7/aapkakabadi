import { Routes } from '@angular/router';
import { LandingPageComponent } from './features/landing/landing-page.component';
import { LoginComponent } from './features/auth/login.component';
import { CustomerDashboardComponent } from './features/customer/customer-dashboard.component';
import { CustomerComplaintsComponent } from './features/customer/customer-complaints.component';
import { AdminLoginComponent } from './features/auth/admin-login.component';

import { AdminLayoutComponent } from './features/admin/admin-layout.component';
import { AdminOverviewComponent } from './features/admin/admin-overview.component';
import { AdminScrapRatesComponent } from './features/admin/admin-scrap-rates.component';
import { AdminPickupsComponent } from './features/admin/admin-pickups.component';
import { AdminSupportComponent } from './features/admin/admin-support.component';

export const routes: Routes = [
  { path: '', component: LandingPageComponent },
  { path: 'login', component: LoginComponent },
  { path: 'admin/login', component: AdminLoginComponent },
  { path: 'customer', component: CustomerDashboardComponent },
  { path: 'customer/complaints', component: CustomerComplaintsComponent },
  { 
    path: 'admin', 
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      { path: 'overview', component: AdminOverviewComponent },
      { path: 'scrap-rates', component: AdminScrapRatesComponent },
      { path: 'pickups', component: AdminPickupsComponent },
      { path: 'support', component: AdminSupportComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
