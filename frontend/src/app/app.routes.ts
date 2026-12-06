import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      { path: '',         loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),         data: { title: 'Accueil' } },
      { path: 'about',    loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent),      data: { title: 'À propos' } },
      { path: 'services', loadComponent: () => import('./features/services/services.component').then(m => m.ServicesComponent), data: { title: 'Services' } },
      { path: 'markets',  loadComponent: () => import('./features/markets/markets.component').then(m => m.MarketsComponent), data: { title: 'Marchés' } },
      { path: 'contact',  loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent), data: { title: 'Contact' } },
      { path: 'legal',    loadComponent: () => import('./features/legal/legal.component').then(m => m.LegalComponent),      data: { title: 'Mentions légales' } },
      { path: 'privacy',  loadComponent: () => import('./features/legal/privacy.component').then(m => m.PrivacyComponent),  data: { title: 'Confidentialité' } }
    ]
  },
  { path: 'admin/login',     loadComponent: () => import('./features/admin/admin-login.component').then(m => m.AdminLoginComponent) },
  { path: 'admin/analytics', canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/admin-analytics.component').then(m => m.AdminAnalyticsComponent) },
  { path: '**', redirectTo: '' }
];
