import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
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

export const InventoryMasterRoute = applyUnsavedChangesGuard(routes);
