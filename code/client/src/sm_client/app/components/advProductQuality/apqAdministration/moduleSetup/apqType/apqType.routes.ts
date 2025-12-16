import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./apqType.component').then(m => m.ApqType),
    children: [
        {
            path: '',
            redirectTo: 'apqtypelist',
            pathMatch: 'full'
        },
        {
            path: 'apqtypelist',
            loadComponent: () => import('./apqTypeList/apqTypeList.component').then(m => m.ApqTypeList)
        },
        {
            path: 'apqtypeactivation',
            loadComponent: () => import('./apqTypeActivation/apqTypeActivation.component').then(m => m.ApqTypeActivation)
        },
        {
            path: 'apqtypecomments',
            loadComponent: () => import('./apqTypeComments/apqTypeComments.component').then(m => m.ApqTypeComments)
        },
        {
            path: 'apqtypevoidrevisionreassignment',
            loadComponent: () => import('./apqTypeVoidRevisionReassignment/apqTypeVoidRevisionReassignment.component').then(m => m.ApqTypeVoidRevisionReassignment)
        },
        {
            path: 'apqtyperelations',
            loadComponent: () => import('./apqTypeRelations/apqTypeRelations.component').then(m => m.ApqTypeRelations),
            children: [
                {
                    path: '',
                    redirectTo: 'apqtyperelapprovalgroup',
                    pathMatch: 'full'
                },
                {
                    path: 'apqtyperelapprovalgroup',
                    loadComponent: () => import('./apqTypeRelations/apqTypeRelApprovalGroup/apqTypeRelApprovalGroup.component').then(m => m.ApqTypeRelApprovalGroup)
                },
                {
                    path: 'apqtyperelprocessreport',
                    loadComponent: () => import('./apqTypeRelations/apqTypeRelProcessReport/apqTypeRelProcessReport.component').then(m => m.ApqTypeRelProcessReport)
                },
                {
                    path: 'apqtypereltaskplantemplate',
                    loadComponent: () => import('./apqTypeRelations/apqTypeRelTaskPlanTemplate/apqTypeRelTaskPlanTemplate.component').then(m => m.ApqTypeRelTaskPlanTemplate)
                }
            ]
        },
        {
            path: 'apqtypenotifications',
            loadComponent: () => import('./apqTypeNotifications/apqTypeNotifications.component').then(m => m.ApqTypeNotifications),
            children: [
                {
                    path: '',
                    redirectTo: 'apqnotification',
                    pathMatch: 'full'
                },
                {
                    path: 'apqnotification',
                    loadComponent: () => import('./apqTypeNotifications/apqNotification/apqNotification.component').then(m => m.ApqNotification)
                },
                {
                    path: 'apqtypeescalation',
                    loadComponent: () => import('./apqTypeNotifications/apqEscalation/apqEscalation.component').then(m => m.ApqEscalation)
                }
            ]
        },
        {
            path: 'apqtypeuiconfig',
            loadComponent: () => import('./uiConfig/uiConfig.component').then(m => m.ApqTypeUiConfig),
            children: [
                {
                    path: '',
                    redirectTo: 'apqidentification',
                    pathMatch: 'full'
                },
                {
                    path: 'apqidentification',
                    loadComponent: () => import('../../../apqIdentification/apqIdentification.component').then(m => m.ApqIdentificationComponent)
                },
                {
                    path: 'apqprocessing',
                    loadComponent: () => import('../../../apqProcessing/apqProcessing.component').then(m => m.ApqProcessingComponent)
                },
                {
                    path: 'apqclosure',
                    loadComponent: () => import('../../../apqClosure/apqClosure.component').then(m => m.ApqClosureComponent)
                }
            ]
        }
    ]
}];

export const ApqTypeRoute = applyUnsavedChangesGuard(routes);