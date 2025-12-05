// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const snReportsRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./snReports.component').then(m => m.SnReports),
    children: [
      {
        path: 'mtbfreporting',
        loadComponent: () => import('./mtbfReporting/mtbfReporting.component').then(m => m.MtbfReporting)
      }
    ]
  }
];
