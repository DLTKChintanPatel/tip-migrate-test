import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./dmDepartmentToApprovalRelation.component').then(m => m.DmDepartmentToApprovalRelation),
    children: [
        {
            path: "",
            redirectTo: 'dmdepartmenttoapprovalrelationquery',
            pathMatch: 'full'
        },
        {
            path: 'dmdepartmenttoapprovalrelationquery',
            loadComponent: () => import('./dmDepartmentToApprovalRelationQuery/dmDepartmentToApprovalRelationQuery.component').then(m => m.DmDepartmentToApprovalRelationQuery)
        },
        {
            path: 'dmdepartmenttoapprovalrelationlist',
            loadComponent: () => import('./dmDepartmentToApprovalRelationList/dmDepartmentToApprovalRelationList.component').then(m => m.DmDepartmentToApprovalRelationList)
        },
        {
            path: 'dmdepartmenttoapprovalrelationformview',
            loadComponent: () => import('./dmDepartmentToApprovalRelationFormView/dmDepartmentToApprovalRelationFormView.component').then(m => m.DmDepartmentToApprovalRelationFormView)
        }
    ]
}];

export const DmDepartmentToApprovalRelationRoute = applyUnsavedChangesGuard(routes);
