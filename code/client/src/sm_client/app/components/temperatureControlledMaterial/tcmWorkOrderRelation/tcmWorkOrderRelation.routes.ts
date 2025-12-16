import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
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

export const TcmWorkOrderRelationRoute = applyUnsavedChangesGuard(routes);
