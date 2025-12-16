import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./riDefaultCriteria.component').then(m => m.RiDefaultCriteria)
  }
];

export const riDefaultCriteriaRoute = applyUnsavedChangesGuard(routes);
