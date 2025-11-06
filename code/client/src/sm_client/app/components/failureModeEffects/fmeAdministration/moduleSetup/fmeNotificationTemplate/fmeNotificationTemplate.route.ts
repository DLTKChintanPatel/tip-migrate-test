import { Routes } from '@angular/router';

/**
 * FME Notification Template Screen Routes (Tier 3)
 *
 * Defines routes for the FME Notification Template screen.
 * Colocated with the fmeNotificationTemplate component for better maintainability.
 */
export const FmeNotificationTemplateRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeNotificationTemplate.component').then(m => m.FmeNotificationTemplateComponent)
  }
];
