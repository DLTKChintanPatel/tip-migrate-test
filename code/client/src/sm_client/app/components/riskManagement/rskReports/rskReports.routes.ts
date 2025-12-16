import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * RSK Reports Screen Routes (Tier 3)
 *
 * Defines routes for the RSK Reports screen and its child views.
 * Colocated with the rskReports component for better maintainability.
 */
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
