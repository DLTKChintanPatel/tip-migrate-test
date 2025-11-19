import { Routes } from "@angular/router";

export const TcmWorkOrderRelationRoute: Routes = [{
    path: "",
    loadComponent: () => import('./tcmWorkOrderRelation.component').then(m => m.TcmWorkOrderRelationComponent),
    children: [
        {
            path: '',
            redirectTo: 'tcmworkorderrelationlist',
            pathMatch: 'full'
        },
        {
            path: 'tcmworkorderrelationlist',
            loadComponent: () => import('./tcmWorkOrderRelationList/tcmWorkOrderRelationList.component').then(m => m.TcmWorkOrderRelationListComponent)
        }
    ]
}];
