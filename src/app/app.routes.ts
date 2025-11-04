import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/dashboard', 
    pathMatch: 'full' 
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./components/signup/signup.component').then(m => m.SignupComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'anomalies',
    loadComponent: () => import('./components/anomaly-list/anomaly-list.component').then(m => m.AnomalyListComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'anomalies/:id',
    loadComponent: () => import('./components/anomaly-detail/anomaly-detail.component').then(m => m.AnomalyDetailComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'detect',
    loadComponent: () => import('./components/anomaly-detection/anomaly-detection.component').then(m => m.AnomalyDetectionComponent),
    canActivate: [AuthGuard],
    data: { roles: ['ADMIN', 'ANALYST'] }
  },
  {
    path: 'profile',
    loadComponent: () => import('./components/user-profile/user-profile.component').then(m => m.UserProfileComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'unauthorized',
    loadComponent: () => import('./components/unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
