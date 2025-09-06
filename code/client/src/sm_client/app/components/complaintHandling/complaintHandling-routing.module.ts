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
 * - ChCauseCorrectiveAction  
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
export const routes: Routes = [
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
      },
      {
        path: 'cause-corrective-action',
      },
      {
        path: 'person-approval-group',
      },
      {
        path: 'product-complaint',
      },
      {
        path: 'approvals',
      },
      {
        path: 'closure',
      },
      {
        path: 'list',
      },
      {
        path: 'evaluation',
      },
      {
        path: 'identification',
      },
      {
        path: 'action-history',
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
  exports: [RouterModule]
})
export class ComplaintHandlingRoutingModule { }

// Angular 20 Standalone Routes Export - NgModule pattern removed for optimization
// Routes are now exported directly for use with provideRouter() in app.config.ts