import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./warehouse.component').then(m => m.Warehouse),
        children: [
            {
                path: '',
                redirectTo: 'warehousequery',
                pathMatch: 'full'
            },
            {
                path: 'warehousequery',
                loadComponent: () => import('./warehouseQuery/warehouseQuery.component').then(m => m.WarehouseQuery)
            },
            {
                path: 'warehouselist',
                loadComponent: () => import('./warehouseList/warehouseList.component').then(m => m.WarehouseList)
            },
            {
                path: 'warehouseformview',
                loadComponent: () => import('./warehouseFormView/warehouseFormView.component').then(m => m.WarehouseFormView)
            },
            {
                path: 'warehousepartnumber',
                loadComponent: () => import('./warehousePartNumber/warehousePartNumber.component').then(m => m.WarehousePartNumber)
            }
        ]
    }
];

export const WarehouseRoutes = applyUnsavedChangesGuard(routes);
