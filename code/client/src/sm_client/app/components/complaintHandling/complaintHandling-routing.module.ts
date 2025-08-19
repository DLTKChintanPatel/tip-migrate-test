import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ComplaintHandlingComponent } from './complaintHandling.component';

/**
 * Complaint Handling Router configuration
 * 
 * Converted from UI-Router states:
 * - app.complainthandling (abstract) -> /complaint-handling (container)
 * - Sub-modules will define their own child routes
 * 
 * Child route modules:
 * - ChNotificationTemplate
 * - ChCauseCorrectiveAction  
 * - ChPersonOrApprovalGroup
 * - ChProductComplaint
 * - ChApprovals
 * - ChClosure
 * - ChList
 * - ChEvaluation
 * - ChIdentification
 * - ChActionHistory
 * - ChAdministration (with nested modules)
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: ComplaintHandlingComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'notification-template',
        loadChildren: () => import('./chNotificationTemplate/chNotificationTemplate.module').then(m => m.ChNotificationTemplateModule)
      },
      {
        path: 'cause-corrective-action',
        loadChildren: () => import('./chCauseCorrectiveAction/chCauseCorrectiveAction.module').then(m => m.ChCauseCorrectiveActionModule)
      },
      {
        path: 'person-approval-group',
        loadChildren: () => import('./chPersonOrApprovalGroup/chPersonOrApprovalGroup.module').then(m => m.ChPersonOrApprovalGroupModule)
      },
      {
        path: 'product-complaint',
        loadChildren: () => import('./chProductComplaint/chProductComplaint.module').then(m => m.ChProductComplaintModule)
      },
      {
        path: 'approvals',
        loadChildren: () => import('./chApprovals/chApprovals.module').then(m => m.ChApprovalsModule)
      },
      {
        path: 'closure',
        loadChildren: () => import('./chClosure/chClosure.module').then(m => m.ChClosureModule)
      },
      {
        path: 'list',
        loadChildren: () => import('./chList/chList.module').then(m => m.ChListModule)
      },
      {
        path: 'evaluation',
        loadChildren: () => import('./chEvaluation/chEvaluation.module').then(m => m.ChEvaluationModule)
      },
      {
        path: 'identification',
        loadChildren: () => import('./chIdentification/chIdentification.module').then(m => m.ChIdentificationModule)
      },
      {
        path: 'action-history',
        loadChildren: () => import('./chActionHistory/chActionHistory.module').then(m => m.ChActionHistoryModule)
      },
      {
        path: 'administration',
        loadChildren: () => import('./chAdministration/chAdministration-routing.module').then(m => m.ChAdministrationRoutingModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ComplaintHandlingRoutingModule {
  
  constructor() {
    // console.log('ComplaintHandling Angular Router configured - 11 main routes + administration routes migrated from UI-Router');
  }
}