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
        loadComponent: () => import('./General/planningApprovalType/planningApprovalType.component').then(m => m.PlanningApprovalTypeComponent)
      },
      {
        path: 'project-to-plan-approval-relation',
        loadComponent: () => import('./General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.component').then(m => m.ProjectToPlanApprovalRelation)
      },
      {
        path: 'program-to-plan-approval-relation',
        loadComponent: () => import('./General/programToPlanApprovalRelation/programToPlanApprovalRelation.component').then(m => m.ProgramToPlanApprovalRelation)
      },
      {
        path: 'manufacturing-plan',
        loadComponent: () => import('./mdManufacturingPlan/mdManufacturingPlan.component').then(m => m.MdManufacturingPlanComponent)
      },
      {
        path: 'work-order',
        loadComponent: () => import('./mdWorkOrder/mdWorkOrder.component').then(m => m.MdWorkOrderComponent)
      },
      {
        path: 'routing',
        loadComponent: () => import('./mdRouting/mdRouting.component').then(m => m.MdRoutingComponent)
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