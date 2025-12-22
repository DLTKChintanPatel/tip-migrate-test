import { Routes } from "@angular/router";

export const MdRoutingRoute: Routes = [{
    path: "",
    loadComponent: () => import('./mdRouting.component').then(m => m.MdRoutingComponent),
    children: [
        {
            path: '',
            redirectTo: 'mdroutingquery',
            pathMatch: 'full'
        },
        {
            path: 'mdroutingquery',
            loadComponent: () => import('./mdRoutingQuery/mdRoutingQuery.component').then(m => m.MdRoutingQueryComponent)
        },
        {
            path: 'mdroutinglist',
            loadComponent: () => import('./mdRoutingList/mdRoutingList.component').then(m => m.MdRoutingListComponent)
        },
        {
            path: 'mdroutingroute',
            loadComponent: () => import('./mdRoutingRoute/mdRoutingRoute.component').then(m => m.MdRoutingRouteComponent)
        },
        {
            path: 'mdroutingopstep',
            loadComponent: () => import('./mdRoutingOpStep/mdRoutingOpStep.component').then(m => m.MdRoutingOpStepComponent)
        }
    ]
}];
