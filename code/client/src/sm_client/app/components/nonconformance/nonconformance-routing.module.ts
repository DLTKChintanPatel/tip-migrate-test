import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { NonconformanceComponent } from './nonconformance.component';
import { ncDataResolver } from '../../services/data.resolver';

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
 * Migration Status: Phase 2 - Angular 20 Optimized with loadComponent and Component Input Binding
 */
export const routes: Routes = [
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
        loadComponent: () => import('./ncList/ncList.component').then(m => m.NcListComponent)
      },
      {
        path: 'list/:filter',
        loadComponent: () => import('./ncList/ncList.component').then(m => m.NcListComponent),
        data: { 
          title: 'NC List - Filtered',
          breadcrumb: 'List (Filtered)'
        }
      },
      {
        path: 'identification',
        loadComponent: () => import('./ncIdentification/ncIdentification.component').then(m => m.NcIdentificationComponent)
      },
      {
        path: 'identification/:ncNumber',
        loadComponent: () => import('./ncIdentification/ncIdentification.component').then(m => m.NcIdentificationComponent),
        resolve: {
          ncData: ncDataResolver
        },
        data: { 
          title: 'NC Identification',
          breadcrumb: 'Identification'
        }
      },
      {
        path: 'discrepancy',
        loadComponent: () => import('./ncDiscrepancy/ncDiscrepancy.component').then(m => m.NcDiscrepancyComponent)
      },
      {
        path: 'disposition',
        loadComponent: () => import('./ncDisposition/ncDisposition.component').then(m => m.NcDispositionComponent)
      },
      {
        path: 'cause-corrective-action',
        loadComponent: () => import('./ncCauseCorrectiveAction/ncCauseCorrectiveAction.component').then(m => m.NcCauseCorrectiveActionComponent)
      },
      {
        path: 'approvals',
        loadComponent: () => import('./ncApprovals/ncApprovals.component').then(m => m.NcApprovalsComponent)
      },
      {
        path: 'closure',
        loadComponent: () => import('./ncClosure/ncClosure.component').then(m => m.NcClosureComponent)
      },
      {
        path: 'task-plan',
        loadComponent: () => import('./ncTaskPlan/ncTaskPlan.component').then(m => m.NcTaskPlanComponent)
      },
      {
        path: 'action-history',
        loadComponent: () => import('./ncActionHistory/ncActionHistory.component').then(m => m.NcActionHistoryComponent)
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
export class NonconformanceRoutingModule { }

// Angular 20 Standalone Routes Export - NgModule pattern removed for optimization
// Routes are now exported directly for use with provideRouter() in app.config.ts