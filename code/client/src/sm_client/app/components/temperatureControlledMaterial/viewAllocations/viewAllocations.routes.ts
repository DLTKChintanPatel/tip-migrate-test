import { Routes } from "@angular/router";

export const ViewAllocationsRoute: Routes = [{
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
