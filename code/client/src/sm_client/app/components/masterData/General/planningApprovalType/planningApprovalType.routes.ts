import { Routes } from '@angular/router';

export const PlanningApprovalTypeRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./planningApprovalType.component').then(m => m.PlanningApprovalTypeComponent),
        children: [
            {
                path: '',
                redirectTo: 'planningapprovaltypequery',
                pathMatch: 'full'
            },
            {
                path: 'planningapprovaltypequery',
                loadComponent: () => import('./planningApprovalTypeQuery/planningApprovalTypeQuery.component').then(m => m.PlanningApprovalTypeQueryComponent)
            },
            {
                path: 'planningapprovaltypelist',
                loadComponent: () => import('./planningApprovalTypeList/planningApprovalTypeList.component').then(m => m.PlanningApprovalTypeListComponent)
            },
            {
                path: 'planningapprovaltypeformview',
                loadComponent: () => import('./planningApprovalTypeFormView/planningApprovalTypeFormView.component').then(m => m.PlanningApprovalTypeFormViewComponent)
            }
        ]
    }
];
