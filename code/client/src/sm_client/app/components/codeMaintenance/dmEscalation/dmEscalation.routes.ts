import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./dmEscalation.component').then(m => m.DmEscalation),
    children: [
        {
            path: "",
            redirectTo: 'dmescalationquery',
            pathMatch: 'full'
        },
        {
            path: 'dmescalationquery',
            loadComponent: () => import('./dmEscalationQuery/dmEscalationQuery.component').then(m => m.DmEscalationQuery)
        },
        {
            path: 'dmescalationlist',
            loadComponent: () => import('./dmEscalationList/dmEscalationList.component').then(m => m.DmEscalationList)
        },
        {
            path: 'dmescalationformview',
            loadComponent: () => import('./dmEscalationFormView/dmEscalationFormView.component').then(m => m.DmEscalationFormView)
        }
    ]
}];

export const DmEscalationRoute = applyUnsavedChangesGuard(routes);
