import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./riFaiReport.component').then(m => m.RiFaiReport)
  }
];

export const riFaiReportRoute = applyUnsavedChangesGuard(routes);
