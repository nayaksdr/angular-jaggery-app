// src/app/app.routes.ts
import { Routes } from '@angular/router';

// Import standalone components
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { LaborListComponent } from './features/labor/labor-list/labor-list.component';
import { LaborFormComponent } from './features/labor/labor-form/labor-form.component';
import { AttendanceMarkComponent } from './features/attendance/attendance-mark/attendance-mark.component';
import { PaymentComponent } from './features/payment/payment.component';
import { DepositFormComponent } from './features/deposit/deposit-form/deposit-form.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';

// Auth guard (functional style)
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'labors', component: LaborListComponent, canActivate: [authGuard] },
  { path: 'labors/add', component: LaborFormComponent, canActivate: [authGuard] },
  { path: 'attendance', component: AttendanceMarkComponent, canActivate: [authGuard] },
  { path: 'payments', component: PaymentComponent, canActivate: [authGuard] },
  { path: 'deposits', component: DepositFormComponent, canActivate: [authGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '**', redirectTo: 'login' }
];
