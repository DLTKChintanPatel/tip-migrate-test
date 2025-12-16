import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Cost Work Type Screen Routes (Tier 3)
 *
 * Defines routes for the Cost Work Type screen and its child views.
 * Colocated with the costWorkType component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./costWorkType.component').then(m => m.CostWorkType),
    children: [
      {
        path: '',
        redirectTo: 'costworktypequery',
        pathMatch: 'full'
      },
      {
        path: 'costworktypequery',
        loadComponent: () => import('./costWorkTypeQuery/costWorkTypeQuery.component').then(m => m.CostWorkTypeQuery)
      },
      {
        path: 'costworktypelist',
        loadComponent: () => import('./costWorkTypeList/costWorkTypeList.component').then(m => m.CostWorkTypeList)
      },
      {
        path: 'costworktypeformview',
        loadComponent: () => import('./costWorkTypeFormView/costWorkTypeFormView.component').then(m => m.CostWorkTypeFormView)
      }
    ]
  }
];

export const CostWorkTypeRoute = applyUnsavedChangesGuard(routes);
