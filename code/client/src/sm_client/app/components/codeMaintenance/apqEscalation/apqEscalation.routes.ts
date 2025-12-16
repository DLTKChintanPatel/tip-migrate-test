import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./apqEscalation.component').then(m => m.ApqEscalation),
    children: [
        {
            path: "",
            redirectTo: 'apqescalationquery',
            pathMatch: 'full'
        },
        {
            path: 'apqescalationquery',
            loadComponent: () => import('./apqEscalationQuery/apqEscalationQuery.component').then(m => m.ApqEscalationQuery)
        },
        {
            path: 'apqescalationlist',
            loadComponent: () => import('./apqEscalationList/apqEscalationList.component').then(m => m.ApqEscalationList)
        },
        {
            path: 'apqescalationresult',
            loadComponent: () => import('./apqEscalationFormView/apqEscalationFormView.component').then(m => m.ApqEscalationFormView)
        }
    ]
}];

export const ApqEscalationRoute = applyUnsavedChangesGuard(routes);
