import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ncNotificationTemplate.component').then(m => m.NcNotificationTemplate)
  }
];

export const ncNotificationTemplateRoute = applyUnsavedChangesGuard(routes);
