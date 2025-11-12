// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const ncNotificationTemplateRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./ncNotificationTemplate.component').then(m => m.NcNotificationTemplate)
  }
];
