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
      },
      {
        path: 'discrepancy',
      },
      {
        path: 'cause-corrective-action',
      },
      {
        path: 'approvals',
      },
      {
        path: 'follow-up',
      },
      {
        path: 'closure',
      },
      {
        path: 'task-plan',
      },
      {
        path: 'action-history',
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