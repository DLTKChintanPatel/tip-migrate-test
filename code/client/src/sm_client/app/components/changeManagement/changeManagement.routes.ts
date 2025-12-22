import { Routes } from '@angular/router';

export const ChangeManagementRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./changeManagement.component').then(m => m.ChangeManagementComponent),
    children: [
      {
        path: '',
        redirectTo: 'cmlist',
        pathMatch: 'full'
      },

      // CM List (default view)
      {
        path: 'cmlist',
        loadComponent: () => import('./cmList/cmList.component').then(m => m.CmListComponent)
      },

      // CM Identification
      {
        path: 'cmidentification',
        loadComponent: () => import('./cmIdentification/cmIdentification.component').then(m => m.CmIdentificationComponent)
      },

      // CM Processing
      {
        path: 'cmprocessing',
        loadComponent: () => import('./cmProcessing/cmProcessing.component').then(m => m.CmProcessingComponent)
      },

      // CM Approvals
      {
        path: 'cmapprovals',
        loadComponent: () => import('./cmApprovals/cmApprovals.component').then(m => m.CmApprovalsComponent)
      },

      // CM Closure
      {
        path: 'cmclosure',
        loadComponent: () => import('./cmClosure/cmClosure.component').then(m => m.CmClosureComponent)
      },

      // CM Task Plan
      {
        path: 'cmtaskplan',
        loadComponent: () => import('./cmTaskPlan/cmTaskPlan.component').then(m => m.CmTaskPlanComponent)
      },

      // CM Action History
      {
        path: 'cmactionhistory',
        loadComponent: () => import('./cmActionHistory/cmActionHistory.component').then(m => m.CmActionHistoryComponent)
      }
    ]
  }
];
