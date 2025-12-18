import { Routes } from "@angular/router";

export const TcmHostInventoryRoute: Routes = [{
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
