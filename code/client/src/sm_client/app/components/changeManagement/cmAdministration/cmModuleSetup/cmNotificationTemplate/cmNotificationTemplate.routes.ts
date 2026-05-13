import { Routes } from '@angular/router';

export const cmNotificationTemplateRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./cmNotificationTemplate.component').then(m => m.CmNotificationTemplate)
  }
];
