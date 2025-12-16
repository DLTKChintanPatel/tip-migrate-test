import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./standardDisposition.component').then(m => m.StandardDisposition),
    children: [
      {
        path: '',
        redirectTo: 'standarddispositionquery',
        pathMatch: 'full'
      },
      {
        path: 'standarddispositionquery',
        loadComponent: () => import('./standardDispositionQuery/standardDispositionQuery.component').then(m => m.StandardDispositionQuery)
      },
      {
        path: 'standarddispositionlist',
        loadComponent: () => import('./standardDispositionList/standardDispositionList.component').then(m => m.StandardDispositionList)
      },
      {
        path: 'standarddispositionformview',
        loadComponent: () => import('./standardDispositionFormView/standardDispositionFormView.component').then(m => m.StandardDispositionFormView)
      }
    ]
  }
];

export const standardDispositionRoute = applyUnsavedChangesGuard(routes);
