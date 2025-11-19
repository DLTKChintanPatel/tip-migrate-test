import { Routes } from '@angular/router';

/**
 * TM Training Method Routes
 *
 * Defines routes for the TM Training Method screen and its child views.
 * Colocated with the tmTrainingMethod component for better maintainability.
 */
export const TmTrainingMethodRoutes: Routes = [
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
