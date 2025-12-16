import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./riskManagement.component').then(m => m.RiskManagementComponent),
    children: [
      {
        path: '',
        redirectTo: 'rsklist',
        pathMatch: 'full'
      },
      {
        path: 'rskactionhistory',
        loadComponent: () => import('./rskActionHistory/rskActionHistory.component').then(m => m.RskActionHistoryComponent)
      },
      {
        path: 'rskapprovals',
        loadComponent: () => import('./rskApprovals/rskApprovals.component').then(m => m.RskApprovalsComponent)
      },
      {
        path: 'rskclosure',
        loadComponent: () => import('./rskClosure/rskClosure.component').then(m => m.RskClosureComponent)
      },
      {
        path: 'rskidentification',
        loadComponent: () => import('./rskIdentification/rskIdentification.component').then(m => m.RskIdentificationComponent)
      },
      {
        path: 'rsklist',
        loadComponent: () => import('./rskList/rskList.component').then(m => m.RskListComponent)
      },
      {
        path: 'rskprocessing',
        loadComponent: () => import('./rskProcessing/rskProcessing.component').then(m => m.RskProcessingComponent)
      },
      {
        path: 'rsktaskplan',
        loadComponent: () => import('./rskTaskPlan/rskTaskPlan.component').then(m => m.RskTaskPlanComponent)
      }
    ]
  }
];

export const RiskManagementRoute = applyUnsavedChangesGuard(routes);
