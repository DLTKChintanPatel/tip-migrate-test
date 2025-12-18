import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./customerType.component').then(m => m.CustomerType),
    children: [
      {
        path: '',
        redirectTo: 'customertypequery',
        pathMatch: 'full'
      },
      {
        path: 'customertypequery',
        loadComponent: () => import('./customerTypeQuery/customerTypeQuery.component').then(m => m.CustomerTypeQuery)
      },
      {
        path: 'customertypelist',
        loadComponent: () => import('./customerTypeList/customerTypeList.component').then(m => m.CustomerTypeList)
      },
      {
        path: 'customertypeformview',
        loadComponent: () => import('./customerTypeFormView/customerTypeFormView.component').then(m => m.CustomerTypeFormView)
      }
    ]
  }
];

export const CustomerTypeRoute = applyUnsavedChangesGuard(routes);
