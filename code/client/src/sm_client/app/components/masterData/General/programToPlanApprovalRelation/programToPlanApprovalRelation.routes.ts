import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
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

export const ProgramToPlanApprovalRelationRoutes = applyUnsavedChangesGuard(routes);
