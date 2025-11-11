import { Routes } from "@angular/router";

export const ProductSubgroupRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./productSubgroup.component').then(m => m.ProductSubgroup),
        children: [
            {
                path: '',
                redirectTo: 'productsubgroupquery',
                pathMatch: 'full'
            },
            {
                path: 'productsubgroupquery',
                loadComponent: () => import('./productSubGroupQuery/productSubgroupQuery.component').then(m => m.ProductSubgroupQuery)
            },
            {
                path: 'productsubgrouplist',
                loadComponent: () => import('./productSubGroupList/productSubgroupList.component').then(m => m.ProductSubgroupList)
            },
            {
                path: 'productsubgroupformview',
                loadComponent: () => import('./productSubGroupFormView/productSubgroupFormView.component').then(m => m.ProductSubgroupFormView)
            }
        ]
    }
];
