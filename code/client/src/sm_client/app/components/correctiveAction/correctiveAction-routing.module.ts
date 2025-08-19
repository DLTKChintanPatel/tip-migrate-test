import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CorrectiveActionComponent } from './correctiveAction.component';

/**
 * Corrective Action Router configuration
 * 
 * Converted from UI-Router states:
 * - app.correctiveaction (abstract) -> /corrective-action (container)
 * - Sub-modules will define their own child routes
 * 
 * Child route modules:
 * - CaList
 * - CaIdentification  
 * - CaDiscrepancy
 * - CaCauseCorrectiveAction
 * - CaApprovals
 * - CaFollowUp
 * - CaClosure
 * - CaTaskPlan
 * - CaActionHistory
 * - CaAdministration (with nested modules)
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: CorrectiveActionComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'list',
        loadChildren: () => import('./caList/caList.module').then(m => m.CaListModule)
      },
      {
        path: 'identification',
        loadChildren: () => import('./caIdentification/caIdentification.module').then(m => m.CaIdentificationModule)
      },
      {
        path: 'discrepancy',
        loadChildren: () => import('./caDiscrepancy/caDiscrepancy.module').then(m => m.CaDiscrepancyModule)
      },
      {
        path: 'cause-corrective-action',
        loadChildren: () => import('./caCauseCorrectiveAction/caCauseCorrectiveAction.module').then(m => m.CaCauseCorrectiveActionModule)
      },
      {
        path: 'approvals',
        loadChildren: () => import('./caApprovals/caApprovals.module').then(m => m.CaApprovalsModule)
      },
      {
        path: 'follow-up',
        loadChildren: () => import('./caFollowUp/caFollowUp.module').then(m => m.CaFollowUpModule)
      },
      {
        path: 'closure',
        loadChildren: () => import('./caClosure/caClosure.module').then(m => m.CaClosureModule)
      },
      {
        path: 'task-plan',
        loadChildren: () => import('./caTaskPlan/caTaskPlan.module').then(m => m.CaTaskPlanModule)
      },
      {
        path: 'action-history',
        loadChildren: () => import('./caActionHistory/caActionHistory.module').then(m => m.CaActionHistoryModule)
      },
      {
        path: 'administration',
        loadChildren: () => import('./caAdministration/caAdministration.module').then(m => m.CaAdministrationModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CorrectiveActionRoutingModule {
  
  constructor() {
    // console.log('CorrectiveAction Angular Router configured - 10 main routes + administration routes migrated from UI-Router');
  }
}