import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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
                loadComponent: () => import('./productSubgroupQuery/productSubgroupQuery.component').then(m => m.ProductSubgroupQuery)
            },
            {
                path: 'productsubgrouplist',
                loadComponent: () => import('./productSubgroupList/productSubgroupList.component').then(m => m.ProductSubgroupList)
            },
            {
                path: 'productsubgroupformview',
                loadComponent: () => import('./productSubgroupFormView/productSubgroupFormView.component').then(m => m.ProductSubgroupFormView)
            }
        ]
    }
];

export const ProductSubgroupRoutes = applyUnsavedChangesGuard(routes);
