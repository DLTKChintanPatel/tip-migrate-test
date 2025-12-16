import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./projectToPlanApprovalRelation.component').then(m => m.ProjectToPlanApprovalRelation),
        children: [
            {
                path: '',
                redirectTo: 'projecttoplanapprovalrelationquery',
                pathMatch: 'full'
            },
            {
                path: 'projecttoplanapprovalrelationquery',
                loadComponent: () => import('./projectToPlanApprovalRelationQuery/projectToPlanApprovalRelationQuery.component').then(m => m.ProjectToPlanApprovalRelationQuery)
            },
            {
                path: 'projecttoplanapprovalrelationlist',
                loadComponent: () => import('./projectToPlanApprovalRelationList/projectToPlanApprovalRelationList.component').then(m => m.ProjectToPlanApprovalRelationList)
            },
            {
                path: 'projecttoplanapprovalrelationformview',
                loadComponent: () => import('./projectToPlanApprovalRelationFormView/projectToPlanApprovalRelationFormView.component').then(m => m.ProjectToPlanApprovalRelationFormView)
            }
        ]
    }
];
export const ProjectToPlanApprovalRelationRoutes = applyUnsavedChangesGuard(routes);
