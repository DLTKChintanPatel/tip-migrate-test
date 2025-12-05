// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const ipDefaultCriteriaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./ipDefaultCriteria.component').then(m => m.default)
  }
];
