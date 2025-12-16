import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * FME Reports Screen Routes (Tier 3)
 *
 * Defines routes for the FME Reports screen and its child views.
 * Colocated with the fmeReports component for better maintainability.
 */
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
