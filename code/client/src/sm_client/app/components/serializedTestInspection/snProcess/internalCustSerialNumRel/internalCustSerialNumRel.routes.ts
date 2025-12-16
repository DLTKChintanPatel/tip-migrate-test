import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./internalCustSerialNumRel.component').then(m => m.InternalCustSerialNumRel),
    children: [
      {
        path: '',
        redirectTo: 'internalcustserialnumrelquery',
        pathMatch: 'full'
      },
      {
        path: 'internalcustserialnumrelquery',
        loadComponent: () => import('./internalCustSerialNumRelQuery/internalCustSerialNumRelQuery.component').then(m => m.InternalCustSerialNumRelQuery)
      },
      {
        path: 'internalcustserialnumrellist',
        loadComponent: () => import('./internalCustSerialNumRelList/internalCustSerialNumRelList.component').then(m => m.InternalCustSerialNumRelList)
      },
      {
        path: 'internalcustserialnumrelformview',
        loadComponent: () => import('./internalCustSerialNumRelFormView/internalCustSerialNumRelFormView.component').then(m => m.InternalCustSerialNumRelFormView)
      }
    ]
  }
];

export const internalCustSerialNumRelRoute = applyUnsavedChangesGuard(routes);
