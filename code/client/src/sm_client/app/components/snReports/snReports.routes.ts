import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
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

export const snReportsRoute = applyUnsavedChangesGuard(routes);
