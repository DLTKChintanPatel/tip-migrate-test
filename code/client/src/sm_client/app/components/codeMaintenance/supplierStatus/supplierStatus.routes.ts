import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./supplierStatus.component').then(m => m.SupplierStatus),
    children: [
      {
        path: '',
        redirectTo: 'supplierstatusquery',
        pathMatch: 'full'
      },
      {
        path: 'supplierstatusquery',
        loadComponent: () => import('./supplierStatusQuery/supplierStatusQuery.component').then(m => m.SupplierStatusQuery)
      },
      {
        path: 'supplierstatuslist',
        loadComponent: () => import('./supplierStatusList/supplierStatusList.component').then(m => m.SupplierStatusList)
      },
      {
        path: 'supplierstatusformview',
        loadComponent: () => import('./supplierStatusFormView/supplierStatusFormView.component').then(m => m.SupplierStatusFormView)
      }
    ]
  }
];
export const SupplierStatusRoute = applyUnsavedChangesGuard(routes);
