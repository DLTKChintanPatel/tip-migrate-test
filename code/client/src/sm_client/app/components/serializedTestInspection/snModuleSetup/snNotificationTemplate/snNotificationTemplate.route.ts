// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const snNotificationTemplateRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./snNotificationTemplate.component').then(m => m.SnNotificationTemplate)
  }
];
