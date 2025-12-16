import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./apqReports.component').then(m => m.ApqReports),
    children: [
      {
        path: '',
        redirectTo: 'apqtrackingreport',
        pathMatch: 'full'
      },
      {
        path: 'apqtrackingreport',
        loadComponent: () => import('./apqTrackingReport/apqTrackingReport.component').then(m => m.ApqTrackingReport)
      }
    ]
  }
];

export const ApqReportsRoute = applyUnsavedChangesGuard(routes);