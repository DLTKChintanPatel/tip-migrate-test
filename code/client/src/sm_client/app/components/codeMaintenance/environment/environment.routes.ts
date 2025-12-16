import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Environment Screen Routes (Tier 3)
 *
 * Defines routes for the Environment screen and its child views.
 * Colocated with the environment component for better maintainability.
 * Used by Complaint Handling (CH) module.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./environment.component').then(m => m.Environment),
    children: [
      {
        path: '',
        redirectTo: 'environmentquery',
        pathMatch: 'full'
      },
      {
        path: 'environmentquery',
        loadComponent: () => import('./environmentQuery/environmentQuery.component').then(m => m.EnvironmentQuery)
      },
      {
        path: 'environmentlist',
        loadComponent: () => import('./environmentList/environmentList.component').then(m => m.EnvironmentList)
      },
      {
        path: 'environmentformview',
        loadComponent: () => import('./environmentFormView/environmentFormView.component').then(m => m.EnvironmentFormView)
      }
    ]
  }
];

export const EnvironmentRoute = applyUnsavedChangesGuard(routes);
