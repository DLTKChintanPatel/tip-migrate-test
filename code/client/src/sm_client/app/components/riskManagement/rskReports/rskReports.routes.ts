import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./rskReports.component').then(m => m.RskReports),
    children: [
      {
        path: '',
        redirectTo: 'rsktrackingreport',
        pathMatch: 'full'
      },
      {
        path: 'rsktrackingreport',
        loadComponent: () => import('./rskTrackingReport/rskTrackingReport.component').then(m => m.RskTrackingReport)
      }
    ]
  }
];

export const RskReportsRoute = applyUnsavedChangesGuard(routes);
