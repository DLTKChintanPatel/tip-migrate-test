// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riFaiReportRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riFaiReport.component').then(m => m.RiFaiReport)
  }
];
