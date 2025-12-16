import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Complaint Handling Routes
 *
 * Comprehensive routing for complaint handling module including:
 * - Complaint identification and evaluation
 * - Cause and corrective action tracking
 * - Approval workflows
 * - Product complaint management
 * - Closure and action history
 *
 * Route structure:
 * - List: Complaint listing view (default)
 * - Identification: Complaint identification screen
 * - Evaluation: Complaint evaluation and assessment
 * - Cause/Corrective Action: Root cause and corrective action tracking
 * - Approvals: Approval workflow management
 * - Closure: Complaint closure processing
 * - Action History: Historical actions and changes
 * - Product Complaint: Product-specific complaint handling
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./complaintHandling.component').then(m => m.ComplaintHandlingComponent),
    children: [
      {
        path: '',
        redirectTo: 'chlist',
        pathMatch: 'full'
      },

      // CH Identification
      {
        path: 'chidentification',
        loadComponent: () => import('./chIdentification/chIdentification.component').then(m => m.ChIdentification)
      },

      // CH Evaluation
      {
        path: 'chevaluation',
        loadComponent: () => import('./chEvaluation/chEvaluation.component').then(m => m.ChEvaluation)
      },

      // CH Cause Corrective Action
      {
        path: 'chcausecorrectiveaction',
        loadComponent: () => import('./chCauseCorrectiveAction/chCauseCorrectiveAction.component').then(m => m.ChCauseCorrectiveAction)
      },

      // CH Closure
      {
        path: 'chclosure',
        loadComponent: () => import('./chClosure/chClosure.component').then(m => m.ChClosure)
      },

      // CH Approvals
      {
        path: 'chapprovals',
        loadComponent: () => import('./chApprovals/chApprovals.component').then(m => m.ChApprovals)
      },

      // CH List (default view)
      {
        path: 'chlist',
        loadComponent: () => import('./chList/chList.component').then(m => m.ChList)
      },

      // CH Action History
      {
        path: 'chactionhistory',
        loadComponent: () => import('./chActionHistory/chActionHistory.component').then(m => m.ChActionHistory)
      },

      // CH Product Complaint
      {
        path: 'chproductcomplaint',
        loadComponent: () => import('./chProductComplaint/chProductComplaint.component').then(m => m.ChProductComplaint)
      }
    ]
  }
];

export const ComplaintHandlingRoute = applyUnsavedChangesGuard(routes);
