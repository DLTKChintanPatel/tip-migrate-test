import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./supplierType.component').then(m => m.SupplierType),
    children: [
      {
        path: '',
        redirectTo: 'suppliertypequery',
        pathMatch: 'full'
      },
      {
        path: 'suppliertypequery',
        loadComponent: () => import('./supplierTypeQuery/supplierTypeQuery.component').then(m => m.SupplierTypeQuery)
      },
      {
        path: 'suppliertypelist',
        loadComponent: () => import('./supplierTypeList/supplierTypeList.component').then(m => m.SupplierTypeList)
      },
      {
        path: 'suppliertypeformview',
        loadComponent: () => import('./supplierTypeFormView/supplierTypeFormView.component').then(m => m.SupplierTypeFormView)
      }
    ]
  }
];

export const SupplierTypeRoute = applyUnsavedChangesGuard(routes);
