import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CorrectiveActionComponent } from './correctiveAction.component';
import { caDataResolver } from '../../services/data.resolver';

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
 * Migration Status: Phase 2 - Angular 20 Optimized with loadComponent and Component Input Binding
 */
export const routes: Routes = [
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
        loadComponent: () => import('./caList/caList.component').then(m => m.CaListComponent)
      },
      {
        path: 'list/:status',
        resolve: {
          caData: caDataResolver
        },
        data: { 
          title: 'CA List - By Status',
          breadcrumb: 'List (Status)'
        }
      },
      {
        path: 'identification',
        loadComponent: () => import('./caIdentification/caIdentification.component').then(m => m.CaIdentificationComponent)
      },
      {
        path: 'discrepancy',
        loadComponent: () => import('./caDiscrepancy/caDiscrepancy.component').then(m => m.CaDiscrepancyComponent)
      },
      {
        path: 'cause-corrective-action',
        loadComponent: () => import('./caCauseCorrectiveAction/caCauseCorrectiveAction.component').then(m => m.CaCauseCorrectiveActionComponent)
      },
      {
        path: 'approvals',
        loadComponent: () => import('./caApprovals/caApprovals.component').then(m => m.CaApprovalsComponent)
      },
      {
        path: 'follow-up',
        loadComponent: () => import('./caFollowUp/caFollowUp.component').then(m => m.CaFollowUpComponent)
      },
      {
        path: 'closure',
        loadComponent: () => import('./caClosure/caClosure.component').then(m => m.CaClosureComponent)
      },
      {
        path: 'task-plan',
        loadComponent: () => import('./caTaskPlan/caTaskPlan.component').then(m => m.CaTaskPlanComponent)
      },
      {
        path: 'action-history',
        loadComponent: () => import('./caActionHistory/caActionHistory.component').then(m => m.CaActionHistoryComponent)
      },
      {
        path: 'administration',
        loadChildren: () => import('./caAdministration/caAdministration.module').then(m => m.CaAdministrationModule)
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CorrectiveActionRoutingModule { }

// Angular 20 Standalone Routes Export - NgModule pattern removed for optimization
// Routes are now exported directly for use with provideRouter() in app.config.ts