import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * FME Notification Template Screen Routes (Tier 3)
 *
 * Defines routes for the FME Notification Template screen.
 * Colocated with the fmeNotificationTemplate component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeNotificationTemplate.component').then(m => m.FmeNotificationTemplateComponent)
  }
];

export const FmeNotificationTemplateRoutes = applyUnsavedChangesGuard(routes);
