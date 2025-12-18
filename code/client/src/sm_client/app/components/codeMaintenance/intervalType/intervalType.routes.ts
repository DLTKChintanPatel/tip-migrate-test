import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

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
