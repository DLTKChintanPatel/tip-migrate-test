import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./productGroup.component').then(m => m.ProductGroup),
        children: [
            {
                path: '',
                redirectTo: 'productgroupquery',
                pathMatch: 'full'
            },
            {
                path: 'productgroupquery',
                loadComponent: () => import('./productGroupQuery/productGroupQuery.component').then(m => m.ProductGroupQuery)
            },
            {
                path: 'productgrouplist',
                loadComponent: () => import('./productGroupList/productGroupList.component').then(m => m.ProductGroupList)
            },
            {
                path: 'productgroupformview',
                loadComponent: () => import('./productGroupFormView/productGroupFormView.component').then(m => m.ProductGroupFormView)
            }
        ]
    }
];

export const ProductGroupRoutes = applyUnsavedChangesGuard(routes);
