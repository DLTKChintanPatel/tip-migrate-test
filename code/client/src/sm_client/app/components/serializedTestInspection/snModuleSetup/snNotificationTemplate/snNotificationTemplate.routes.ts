import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./snNotificationTemplate.component').then(m => m.SnNotificationTemplate)
  }
];

export const snNotificationTemplateRoute = applyUnsavedChangesGuard(routes);
