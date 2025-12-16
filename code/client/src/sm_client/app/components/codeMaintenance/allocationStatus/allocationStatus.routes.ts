import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./allocationStatus.component').then(m => m.AllocationStatus),
    children: [
        {
            path: '',
            redirectTo: 'allocationstatuslist',
            pathMatch: 'full'
        },
        {
            path: 'allocationstatuslist',
            loadComponent: () => import('./allocationStatusList/allocationStatusList.component').then(m => m.AllocationStatusList)
        },
        {
            path: 'allocationstatusformview',
            loadComponent: () => import('./allocationStatusFormView/allocationStatusFormView.component').then(m => m.AllocationStatusFormView)
        }
    ]
}];

export const AllocationStatusRoute = applyUnsavedChangesGuard(routes);
