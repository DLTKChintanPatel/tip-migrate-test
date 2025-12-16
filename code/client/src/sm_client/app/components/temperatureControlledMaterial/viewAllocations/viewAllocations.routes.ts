import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./viewAllocations.component').then(m => m.ViewAllocations),
    children: [
        {
            path: '',
            redirectTo: 'viewallocationslist',
            pathMatch: 'full'
        },
        {
            path: 'viewallocationslist',
            loadComponent: () => import('./viewAllocationsList/viewAllocationsList.component').then(m => m.ViewAllocationsList)
        }
    ]
}];

export const ViewAllocationsRoute = applyUnsavedChangesGuard(routes);
