import { Routes } from "@angular/router";

export const RskEscalationRoute: Routes = [
    {
        path: '',
        loadComponent: () => import('./rskEscalation.component').then(m => m.RskEscalation),
        children: [
            {
                path: '',
                redirectTo: 'rskescalationquery',
                pathMatch: 'full'
            }, 
            {
                path: 'rskescalationquery',
                loadComponent: () => import('./rskEscalationQuery/rskEscalationQuery.component').then(m => m.RskEscalationQuery)
            }, 
            {
                path: 'rskescalationlist', 
                loadComponent: () => import('./rskEscalationList/rskEscalationList.component').then(m => m.RskEscalationList)
            }, 
            {
                path: 'rskescalationformview',
                loadComponent: () => import('./rskEscalationFormView/rskEscalationFormView.component').then(m => m.RskEscalationFormView)
            }
        ]
    }
];