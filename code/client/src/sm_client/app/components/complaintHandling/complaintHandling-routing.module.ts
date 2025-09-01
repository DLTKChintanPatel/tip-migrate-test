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
        loadComponent: () => import('./chNotificationTemplate/chNotificationTemplate.component').then(m => m.ChNotificationTemplateComponent)
      },
      {
        path: 'cause-corrective-action',
        loadComponent: () => import('./chCauseCorrectiveAction/chCauseCorrectiveAction.component').then(m => m.ChCauseCorrectiveActionComponent)
      },
      {
        path: 'person-approval-group',
        loadComponent: () => import('./chPersonOrApprovalGroup/chPersonOrApprovalGroup.component').then(m => m.ChPersonOrApprovalGroupComponent)
      },
      {
        path: 'product-complaint',
        loadComponent: () => import('./chProductComplaint/chProductComplaint.component').then(m => m.ChProductComplaintComponent)
      },
      {
        path: 'approvals',
        loadComponent: () => import('./chApprovals/chApprovals.component').then(m => m.ChApprovalsComponent)
      },
      {
        path: 'closure',
        loadComponent: () => import('./chClosure/chClosure.component').then(m => m.ChClosureComponent)
      },
      {
        path: 'list',
        loadComponent: () => import('./chList/chList.component').then(m => m.ChListComponent)
      },
      {
        path: 'evaluation',
        loadComponent: () => import('./chEvaluation/chEvaluation.component').then(m => m.ChEvaluationComponent)
      },
      {
        path: 'identification',
        loadComponent: () => import('./chIdentification/chIdentification.component').then(m => m.ChIdentificationComponent)
      },
      {
        path: 'action-history',
        loadComponent: () => import('./chActionHistory/chActionHistory.component').then(m => m.ChActionHistoryComponent)
      },
      {
        path: 'administration',
        loadChildren: () => import('./chAdministration/chAdministration-routing.module').then(m => m.ChAdministrationRoutingModule)
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [],
})
export class ComplaintHandlingRoutingModule {
  
  constructor() {
    // console.log('ComplaintHandling Angular Router configured - 11 main routes + administration routes migrated from UI-Router');
  }
}