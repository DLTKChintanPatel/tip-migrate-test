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
      },
      {
        path: 'list/:filter',
        data: { 
          title: 'NC List - Filtered',
          breadcrumb: 'List (Filtered)'
        }
      },
      {
        path: 'identification',
      },
      {
        path: 'identification/:ncNumber',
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
      },
      {
        path: 'disposition',
      },
      {
        path: 'cause-corrective-action',
      },
      {
        path: 'approvals',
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