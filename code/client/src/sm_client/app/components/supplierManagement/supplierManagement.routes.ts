import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./supplierManagement.component').then(m => m.SupplierManagementComponent),
        children: [
            {
                path: 'bidcalculator',
                loadComponent: () => import('./bidCalculator/bidCalculator.component').then(m => m.BidCalculatorComponent)
            },
            {
                path: 'letterdistribution',
                loadChildren: () => import('./letterDistribution/letterDistribution.routes').then(m => m.LetterDistributionRoute)
            },
            {
                path: 'purchasingdetail',
                loadChildren: () => import('./purchasingDetail/purchasingDetail.routes').then(m => m.purchasingDetailRoute)
            },
            {
                path: 'suppliercommadmin',
                loadChildren: () => import('./supplierCommAdmin/supplierCommAdmin.routes').then(m => m.SupplierCommAdminRoute)
            },
            {
                path: 'supplierrecovery',
                loadComponent: () => import('./supplierRecovery/supplierRecovery.component').then(m => m.SupplierRecoveryComponent)
            },
            {
                path: 'viewmonthlyresults',
                loadChildren: () => import('./viewMonthlyResults/viewMonthlyResults.routes').then(m => m.ViewMonthlyResultsRoute)
            }
        ]
    }
];

export const SupplierManagementRoute = applyUnsavedChangesGuard(routes);
