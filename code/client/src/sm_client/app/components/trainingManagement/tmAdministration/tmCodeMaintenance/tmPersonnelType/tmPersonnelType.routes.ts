import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * TM Personnel Type Routes (Tier 4)
 *
 * Defines routes for the TM Personnel Type screen and its child views.
 * Colocated with the tmPersonnelType component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmPersonnelType.component').then(m => m.TmPersonnelType),
    children: [
      {
        path: '',
        redirectTo: 'tmpersonneltypequery',
        pathMatch: 'full'
      },
      {
        path: 'tmpersonneltypequery',
        loadComponent: () => import('./tmPersonnelTypeQuery/tmPersonnelTypeQuery.component').then(m => m.TmPersonnelTypeQuery)
      },
      {
        path: 'tmpersonneltypelist',
        loadComponent: () => import('./tmPersonnelTypeList/tmPersonnelTypeList.component').then(m => m.TmPersonnelTypeList)
      },
      {
        path: 'tmpersonneltypeformview',
        loadComponent: () => import('./tmPersonnelTypeFormView/tmPersonnelTypeFormView.component').then(m => m.TmPersonnelTypeFormView)
      }
    ]
  }
];

export const TmPersonnelTypeRoutes = applyUnsavedChangesGuard(routes);
