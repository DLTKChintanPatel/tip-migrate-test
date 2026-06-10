import { Routes } from '@angular/router';

export const FmeNotificationTemplateRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeNotificationTemplate.component').then(m => m.FmeNotificationTemplateComponent)
  }
];
