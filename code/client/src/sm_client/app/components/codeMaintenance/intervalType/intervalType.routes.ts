import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Interval Type Screen Routes (Tier 3)
 *
 * Defines routes for the Interval Type screen and its child views.
 * Colocated with the intervalType component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./intervalType.component').then(m => m.IntervalType),
    children: [
      {
        path: '',
        redirectTo: 'intervaltypequery',
        pathMatch: 'full'
      },
      {
        path: 'intervaltypequery',
        loadComponent: () => import('./intervalTypeQuery/intervalTypeQuery.component').then(m => m.IntervalTypeQuery)
      },
      {
        path: 'intervaltypelist',
        loadComponent: () => import('./intervalTypeList/intervalTypeList.component').then(m => m.IntervalTypeList)
      },
      {
        path: 'intervaltypeformview',
        loadComponent: () => import('./intervalTypeFormView/intervalTypeFormView.component').then(m => m.IntervalTypeFormView)
      }
    ]
  }
];

export const IntervalTypeRoute = applyUnsavedChangesGuard(routes);
