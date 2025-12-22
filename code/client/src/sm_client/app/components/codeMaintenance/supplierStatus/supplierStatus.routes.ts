import { Routes } from '@angular/router';

export const SupplierStatusRoute: Routes = [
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
