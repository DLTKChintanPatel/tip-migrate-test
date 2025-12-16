import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./advProductQuality.component').then(m => m.AdvProductQualityComponent),
    children: [
        {
            path: '',
            redirectTo: 'apqlist',
            pathMatch: 'full'
        },
        {
            path: 'apqlist',
            loadComponent: () => import('./apqList/apqList.component').then(m => m.ApqListComponent)
        },
        {
            path: 'apqidentification',
            loadComponent: () => import('./apqIdentification/apqIdentification.component').then(m => m.ApqIdentificationComponent)
        },
        {
            path: 'apqprocessing',
            loadComponent: () => import('./apqProcessing/apqProcessing.component').then(m => m.ApqProcessingComponent)
        },
        {
            path: 'apqapprovals',
            loadComponent: () => import('.//apqApprovals/apqApprovals.component').then(m => m.ApqApprovalsComponent)
        },
        {
            path: 'apqclosure',
            loadComponent: () => import('./apqClosure/apqClosure.component').then(m => m.ApqClosureComponent)
        },
        {
            path: 'apqtaskplan',
            loadComponent: () => import('./apqTaskPlan/apqTaskPlan.component').then(m => m.ApqTaskPlanComponent)
        },
        {
            path: 'apqactionhistory',
            loadComponent: () => import('./apqActionHistory/apqActionHistory.component').then(m => m.ApqActionHistoryComponent)
        }
    ]
}];

export const AdvProductQualityRoute = applyUnsavedChangesGuard(routes);