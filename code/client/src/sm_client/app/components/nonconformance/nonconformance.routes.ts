import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./nonconformance.component').then(m => m.NonconformanceComponent),
    children: [
      {
        path: 'nclist',
        loadComponent: () => import('./ncList/ncList.component').then(m => m.NcListComponent)
      },
      {
        path: 'ncidentification',
        loadComponent: () => import('./ncIdentification/ncIdentification.component').then(m => m.NcIdentificationComponent)
      },
      {
        path: 'ncdiscrepancy',
        loadComponent: () => import('./ncDiscrepancy/ncDiscrepancy.component').then(m => m.NcDiscrepancyComponent)
      },
      {
        path: 'ncdisposition',
        loadComponent: () => import('./ncDisposition/ncDisposition.component').then(m => m.NcDispositionComponent)
      },
      {
        path: 'nccausecorrectiveaction',
        loadComponent: () => import('./ncCauseCorrectiveAction/ncCauseCorrectiveAction.component').then(m => m.NcCauseCorrectiveActionComponent)
      },
      {
        path: 'ncapprovals',
        loadComponent: () => import('./ncApprovals/ncApprovals.component').then(m => m.NcApprovalsComponent)
      },
      {
        path: 'ncclosure',
        loadComponent: () => import('./ncClosure/ncClosure.component').then(m => m.NcClosureComponent)
      },
      {
        path: 'nctaskplan',
        loadComponent: () => import('./ncTaskPlan/ncTaskPlan.component').then(m => m.NcTaskPlanComponent)
      },
      {
        path: 'ncactionhistory',
        loadComponent: () => import('./ncActionHistory/ncActionHistory.component').then(m => m.NcActionHistoryComponent)
      }
    ]
  }
];

// Read-only routes (list, history, approvals) are automatically excluded
export const nonconformanceRoute = applyUnsavedChangesGuard(routes);
