import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeNotificationTemplate.component').then(m => m.FmeNotificationTemplateComponent)
  }
];

export const FmeNotificationTemplateRoutes = applyUnsavedChangesGuard(routes);
