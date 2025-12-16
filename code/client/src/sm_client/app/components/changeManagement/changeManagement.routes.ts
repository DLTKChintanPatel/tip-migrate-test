import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Change Management Routes
 *
 * Comprehensive routing for change management module including:
 * - Change request identification and processing
 * - Approval workflows
 * - Task plan management
 * - Closure and action history
 *
 * Route structure:
 * - List: Change request listing view (default)
 * - Identification: Change request identification screen
 * - Processing: Change request processing and evaluation
 * - Approvals: Approval workflow management
 * - Closure: Change request closure processing
 * - Task Plan: Task plan creation and management
 * - Action History: Historical actions and changes
 */
const routes: Routes = [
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

export const ChangeManagementRoute = applyUnsavedChangesGuard(routes);
