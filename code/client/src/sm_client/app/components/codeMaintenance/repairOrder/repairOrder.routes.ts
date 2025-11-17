import { Routes } from "@angular/router";

export const RepairOrderRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./repairOrder.component').then(m => m.RepairOrder),
        children: [
            {
                path: '',
                redirectTo: 'repairorderquery',
                pathMatch: 'full'
            },
            {
                path: 'repairorderquery',
                loadComponent: () => import('./repairOrderQuery/repairOrderQuery.component').then(m => m.RepairOrderQuery)
            },
            {
                path: 'repairorderlist',
                loadComponent: () => import('./repairOrderList/repairOrderList.component').then(m => m.RepairOrderList)
            },
            {
                path: 'repairorderformview',
                loadComponent: () => import('./repairOrderFormView/repairOrderFormView.component').then(m => m.RepairOrderFormView)
            },
            {
                path: 'repairorderworkorders',
                loadComponent: () => import('./repairOrderWorkOrders/repairOrderWorkOrders.component').then(m => m.RepairOrderWorkOrders)
            }
        ]
    }
];
