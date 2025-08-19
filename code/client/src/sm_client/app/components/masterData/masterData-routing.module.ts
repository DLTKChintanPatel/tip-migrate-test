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
 * - ProjectToPlanApprovalRelation
 * - ProgramToPlanApprovalRelation
 * - MdManufacturingPlan
 * - MdWorkOrder
 * - MdRouting
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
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
        loadChildren: () => import('./General/planningApprovalType/planningApprovalType.module').then(m => m.PlanningApprovalTypeModule)
      },
      {
        path: 'project-to-plan-approval-relation',
        loadChildren: () => import('./General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.module').then(m => m.ProjectToPlanApprovalRelationModule)
      },
      {
        path: 'program-to-plan-approval-relation',
        loadChildren: () => import('./General/programToPlanApprovalRelation/programToPlanApprovalRelation.module').then(m => m.ProgramToPlanApprovalRelationModule)
      },
      {
        path: 'manufacturing-plan',
        loadChildren: () => import('./mdManufacturingPlan/mdManufacturingPlan.module').then(m => m.MdManufacturingPlanModule)
      },
      {
        path: 'work-order',
        loadChildren: () => import('./mdWorkOrder/mdWorkOrder.module').then(m => m.MdWorkOrderModule)
      },
      {
        path: 'routing',
        loadChildren: () => import('./mdRouting/mdRouting.module').then(m => m.MdRoutingModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MasterDataRoutingModule {
  
  constructor() {
    // console.log('MasterData Angular Router configured - 6 main routes migrated from UI-Router');
  }
}