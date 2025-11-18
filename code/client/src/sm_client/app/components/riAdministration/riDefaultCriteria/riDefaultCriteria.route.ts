// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riDefaultCriteriaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riDefaultCriteria.component').then(m => m.RiDefaultCriteria)
  }
];
