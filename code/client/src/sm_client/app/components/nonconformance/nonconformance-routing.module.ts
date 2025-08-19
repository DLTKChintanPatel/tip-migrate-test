import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { NonconformanceComponent } from './nonconformance.component';

/**
 * Nonconformance Router configuration
 * 
 * Converted from UI-Router states:
 * - app.nonconformance (abstract) -> /nonconformance (container)
 * - Sub-modules will define their own child routes
 * 
 * Child route modules:
 * - NcList
 * - NcIdentification  
 * - NcDiscrepancy
 * - NcDisposition
 * - NcCauseCorrectiveAction
 * - NcApprovals
 * - NcClosure
 * - NcTaskPlan
 * - NcActionHistory
 * - NcAdministration (with nested modules)
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: NonconformanceComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'list',
        loadChildren: () => import('./ncList/ncList.module').then(m => m.NcListModule)
      },
      {
        path: 'identification',
        loadChildren: () => import('./ncIdentification/ncIdentification.module').then(m => m.NcIdentificationModule)
      },
      {
        path: 'discrepancy',
        loadChildren: () => import('./ncDiscrepancy/ncDiscrepancy.module').then(m => m.NcDiscrepancyModule)
      },
      {
        path: 'disposition',
        loadChildren: () => import('./ncDisposition/ncDisposition.module').then(m => m.NcDispositionModule)
      },
      {
        path: 'cause-corrective-action',
        loadChildren: () => import('./ncCauseCorrectiveAction/ncCauseCorrectiveAction.module').then(m => m.NcCauseCorrectiveActionModule)
      },
      {
        path: 'approvals',
        loadChildren: () => import('./ncApprovals/ncApprovals.module').then(m => m.NcApprovalsModule)
      },
      {
        path: 'closure',
        loadChildren: () => import('./ncClosure/ncClosure.module').then(m => m.NcClosureModule)
      },
      {
        path: 'task-plan',
        loadChildren: () => import('./ncTaskPlan/ncTaskPlan.module').then(m => m.NcTaskPlanModule)
      },
      {
        path: 'action-history',
        loadChildren: () => import('./ncActionHistory/ncActionHistory.module').then(m => m.NcActionHistoryModule)
      },
      {
        path: 'administration',
        loadChildren: () => import('./ncAdministration/ncAdministration.module').then(m => m.NcAdministrationModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NonconformanceRoutingModule {
  
  constructor() {
    // console.log('Nonconformance Angular Router configured - 10 main routes + administration routes migrated from UI-Router');
  }
}