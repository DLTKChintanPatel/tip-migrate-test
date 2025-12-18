import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeReports.component').then(m => m.FmeReports),
    children: [
      {
        path: '',
        redirectTo: 'fmetrackingreport',
        pathMatch: 'full'
      },
      {
        path: 'fmetrackingreport',
        loadComponent: () => import('./fmeTrackingReport/fmeTrackingReport.component').then(m => m.FmeTrackingReport)
      }
    ]
  }
];

export const FmeReportsRoutes = applyUnsavedChangesGuard(routes);
