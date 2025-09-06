import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MasterDataComponent } from './masterData.component';

/**
 * Master Data Router configuration
 * 
 * Converted from UI-Router states:
 * - app.masterdata (abstract) -> /master-data (container)
 * - Sub-modules will define their own child routes
 * 
 * Child route modules:
 * - PlanningApprovalType
 * - MdManufacturingPlan
 * - MdWorkOrder
 * - MdRouting
 * 
 * Migration Status: Phase 1 - Complete
 */
export const routes: Routes = [
  {
    path: '',
    component: MasterDataComponent,
    children: [
      {
        path: '',
        redirectTo: 'manufacturing-plan',
        pathMatch: 'full'
      },
      {
        path: 'planning-approval-type',
      },
      {
        path: 'project-to-plan-approval-relation',
      },
      {
        path: 'program-to-plan-approval-relation',
      },
      {
        path: 'manufacturing-plan',
      },
      {
        path: 'work-order',
      },
      {
        path: 'routing',
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MasterDataRoutingModule { }

// Angular 20 Standalone Routes Export - NgModule pattern removed for optimization
// Routes are now exported directly for use with provideRouter() in app.config.ts