import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./inventoryStatus.component').then(m => m.InventoryStatus),
    children: [
        {
            path: '',
            redirectTo: 'inventorystatuslist',
            pathMatch: 'full'
        },
        {
            path: 'inventorystatuslist',
            loadComponent: () => import('./inventoryStatusList/inventoryStatusList.component').then(m => m.InventoryStatusList)
        },
        {
            path: 'inventorystatusformview',
            loadComponent: () => import('./inventoryStatusFormView/inventoryStatusFormView.component').then(m => m.InventoryStatusFormView)
        }
    ]
}];

export const InventoryStatusRoute = applyUnsavedChangesGuard(routes);
