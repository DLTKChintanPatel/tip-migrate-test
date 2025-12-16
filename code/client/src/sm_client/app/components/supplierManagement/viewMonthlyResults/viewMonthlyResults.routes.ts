import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./viewMonthlyResults.component').then(m => m.ViewMonthlyResults),
        children: [
            {
                path: '',
                redirectTo: 'vmrquerybuild',
                pathMatch: 'full'
            },
            {
                path: 'vmrquerybuild',
                loadComponent: () => import('./vmrQueryBuild/vmrQueryBuild.component').then(m => m.VmrQueryBuild)
            },
            {
                path: 'suppliergridview',
                loadComponent: () => import('./supplierGridView/supplierGridView.component').then(m => m.SupplierGridView)
            },
            {
                path: 'bysupplier',
                loadComponent: () => import('./bySupplier/bySupplier.component').then(m => m.BySupplier)
            },
            {
                path: 'bypartnumber',
                loadComponent: () => import('./byPartNumber/byPartNumber.component').then(m => m.ByPartNumber)
            },
            {
                path: 'bycommoditycode',
                loadComponent: () => import('./byCommodityCode/byCommodityCode.component').then(m => m.ByCommodityCode)
            }
        ]
    }
];

export const ViewMonthlyResultsRoute = applyUnsavedChangesGuard(routes);
