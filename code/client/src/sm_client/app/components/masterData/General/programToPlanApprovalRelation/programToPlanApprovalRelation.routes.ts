import { Routes } from '@angular/router';

export const ProgramToPlanApprovalRelationRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./programToPlanApprovalRelation.component').then(m => m.ProgramToPlanApprovalRelation),
        children: [
            {
                path: '',
                redirectTo: 'programtoplanapprovalrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'programtoplanapprovalrelationquery',
                loadComponent: () => import('./programToPlanApprovalRelationQuery/programToPlanApprovalRelationQuery.component').then(m => m.ProgramToPlanApprovalRelationQuery)
            },
            {
                path: 'programtoplanapprovalrelationlist',
                loadComponent: () => import('./programToPlanApprovalRelationList/programToPlanApprovalRelationList.component').then(m => m.ProgramToPlanApprovalRelationList)
            },
            {
                path: 'programtoplanapprovalrelationformview',
                loadComponent: () => import('./programToPlanApprovalRelationFormView/programToPlanApprovalRelationFormView.component').then(m => m.ProgramToPlanApprovalRelationFormView)
            }
        ]
    }
];
