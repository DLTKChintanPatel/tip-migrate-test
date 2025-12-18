import { Routes } from "@angular/router";

export const InventoryStatusRoute: Routes = [{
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
