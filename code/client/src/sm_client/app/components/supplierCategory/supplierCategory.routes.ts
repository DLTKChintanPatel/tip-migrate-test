import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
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

export const SupplierCategoryRoute = applyUnsavedChangesGuard(routes);
