import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./tcmHostInventory.component').then(m => m.TcmHostInventory),
    children: [
        {
            path: '',
            redirectTo: 'tcmhostinventorylist',
            pathMatch: 'full'
        },
        {
            path: 'tcmhostinventorylist',
            loadComponent: () => import('./tcmHostInventoryList/tcmHostInventoryList.component').then(m => m.TcmHostInventoryList)
        }
    ]
}];

export const TcmHostInventoryRoute = applyUnsavedChangesGuard(routes);
