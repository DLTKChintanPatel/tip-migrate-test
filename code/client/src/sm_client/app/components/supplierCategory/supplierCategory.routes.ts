import { Routes } from '@angular/router';

export const SupplierCategoryRoute: Routes = [
    {
        path: '',
        loadComponent: () => import('./supplierCategory.component').then(m => m.SupplierCategoryComponent),
        children: [
            {
                path: 'suppliercategoryuiconfig',
                loadChildren: () => import('./supplierCategoryUiConfig/supplierCategoryUiConfig.routes').then(m => m.SupplierCategoryUiConfigRoute)
            }
        ]
    }
];
