import { Routes } from '@angular/router';

export const ipDefaultCriteriaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./ipDefaultCriteria.component').then(m => m.default)
  }
];
