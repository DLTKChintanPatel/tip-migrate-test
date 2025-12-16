import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

/**
 * TM Setup Routes (Tier 3)
 *
 * Defines routes for the TM Setup screen and its child views.
 * Colocated with the tmSetup component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmSetup.component').then(m => m.TmSetupComponent),
    children: [
      {
        path: '',
        redirectTo: 'tmsetuplist',
        pathMatch: 'full'
      },
      {
        path: 'tmsetuplist',
        loadComponent: () => import('./tmSetupList/tmSetupList.component').then(m => m.TmSetupList)
      },
      {
        path: 'tmsetupcomments',
        loadComponent: () => import('./tmSetupComments/tmSetupComments.component').then(m => m.TmSetupComments)
      },
      {
        path: 'tmsetupescalation',
        loadComponent: () => import('./tmSetupEscalation/tmSetupEscalation.component').then(m => m.TmSetupEscalation)
      },
      {
        path: 'tmsetupvalidation',
        loadComponent: () => import('./tmSetupValidation/tmSetupValidation.component').then(m => m.TmSetupValidation)
      }
    ]
  }
];

export const TmSetupRoutes = applyUnsavedChangesGuard(routes);
