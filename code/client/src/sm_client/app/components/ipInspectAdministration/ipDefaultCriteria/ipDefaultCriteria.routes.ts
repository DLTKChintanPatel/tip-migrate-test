import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ipDefaultCriteria.component').then(m => m.default)
  }
];

export const ipDefaultCriteriaRoute = applyUnsavedChangesGuard(routes);
