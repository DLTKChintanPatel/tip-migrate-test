import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tcSessionVariables.component').then(m => m.TcSessionVariables)
  }
];

export const tcSessionVariablesRoute = applyUnsavedChangesGuard(routes);
