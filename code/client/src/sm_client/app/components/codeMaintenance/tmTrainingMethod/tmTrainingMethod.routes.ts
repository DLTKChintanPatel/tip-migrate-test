import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * TM Training Method Routes
 *
 * Defines routes for the TM Training Method screen and its child views.
 * Colocated with the tmTrainingMethod component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmTrainingMethod.component').then(m => m.TmTrainingMethod),
    children: [
      {
        path: '',
        redirectTo: 'tmtrainingmethodquery',
        pathMatch: 'full'
      },
      {
        path: 'tmtrainingmethodquery',
        loadComponent: () => import('./tmTrainingMethodQuery/tmTrainingMethodQuery.component').then(m => m.TmTrainingMethodQuery)
      },
      {
        path: 'tmtrainingmethodlist',
        loadComponent: () => import('./tmTrainingMethodList/tmTrainingMethodList.component').then(m => m.TmTrainingMethodList)
      },
      {
        path: 'tmtrainingmethodformview',
        loadComponent: () => import('./tmTrainingMethodFormView/tmTrainingMethodFormView.component').then(m => m.TmTrainingMethodFormView)
      }
    ]
  }
];

export const TmTrainingMethodRoutes = applyUnsavedChangesGuard(routes);
