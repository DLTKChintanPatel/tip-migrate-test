import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./serverLogMaintenance.component').then(m => m.ServerLogMaintenance)
  }
];

export const ServerLogMaintenanceRoute = applyUnsavedChangesGuard(routes);
