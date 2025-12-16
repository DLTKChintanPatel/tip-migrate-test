import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * TM Training Type Routes
 *
 * Defines routes for the TM Training Type screen and its child views.
 * Colocated with the tmTrainingType component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmTrainingType.component').then(m => m.TmTrainingType),
    children: [
      {
        path: '',
        redirectTo: 'tmtrainingtypequery',
        pathMatch: 'full'
      },
      {
        path: 'tmtrainingtypequery',
        loadComponent: () => import('./tmTrainingTypeQuery/tmTrainingTypeQuery.component').then(m => m.TmTrainingTypeQuery)
      },
      {
        path: 'tmtrainingtypelist',
        loadComponent: () => import('./tmTrainingTypeList/tmTrainingTypeList.component').then(m => m.TmTrainingTypeList)
      },
      {
        path: 'tmtrainingtypeformview',
        loadComponent: () => import('./tmTrainingTypeFormView/tmTrainingTypeFormView.component').then(m => m.TmTrainingTypeFormView)
      }
    ]
  }
];

export const TmTrainingTypeRoutes = applyUnsavedChangesGuard(routes);
