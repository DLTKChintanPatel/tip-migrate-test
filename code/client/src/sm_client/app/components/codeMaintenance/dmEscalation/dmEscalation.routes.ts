import { Routes } from "@angular/router";

export const DmEscalationRoute: Routes = [{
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
