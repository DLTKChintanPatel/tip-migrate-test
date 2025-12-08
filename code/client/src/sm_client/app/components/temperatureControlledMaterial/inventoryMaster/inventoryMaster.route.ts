import { Routes } from "@angular/router";

export const InventoryMasterRoute: Routes = [{
    path: "",
    loadComponent: () => import('./inventoryMaster.component').then(m => m.InventoryMasterComponent),
    children: [
        {
            path: '',
            redirectTo: 'inventorymasterlist',
            pathMatch: 'full'
        },
        {
            path: 'inventorymasterlist',
            loadComponent: () => import('./inventoryMasterList/inventoryMasterList.component').then(m => m.InventoryMasterListComponent)
        },
        {
            path: 'inventory',
            loadComponent: () => import('./inventory/inventory.component').then(m => m.InventoryComponent)
        }
    ]
}];
