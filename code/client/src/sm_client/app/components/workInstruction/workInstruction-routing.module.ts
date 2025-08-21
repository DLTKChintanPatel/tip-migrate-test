import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { WorkInstructionController } from './workInstruction.component';

/**
 * Work Instruction Router configuration
 * 
 * Converted from UI-Router states:
 * - app.workinstruction (abstract) -> /work-instruction (container)
 * - Sub-modules will define their own child routes
 * 
 * Child route modules:
 * - WorkInstructionQuery
 * - WorkInstructionList
 * - WorkInstructionSpecificCriteria
 * - WorkInstructionSpecificInstructions
 * - WorkOrderApproval
 * - WorkInstructionStepRelation
 * - WorkOrderStepRelation
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: WorkInstructionController,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'query',
        loadChildren: () => import('./workInstructionQuery/workInstructionQuery.module').then(m => m.WorkInstructionQueryModule)
      },
      {
        path: 'list',
        loadChildren: () => import('./workInstructionList/workInstructionList.module').then(m => m.WorkInstructionListModule)
      },
      {
        path: 'specific-criteria',
        loadChildren: () => import('./workInstructionSpecificCriteria/workInstructionSpecificCriteria.module').then(m => m.WorkInstructionSpecificCriteriaModule)
      },
      {
        path: 'specific-instructions',
        loadChildren: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructions.module').then(m => m.WorkInstructionSpecificInstructionsModule)
      },
      {
        path: 'work-order-approval',
        loadChildren: () => import('./workOrderApproval/workOrderApproval.module').then(m => m.WorkOrderApprovalModule)
      },
      {
        path: 'step-relation',
        loadChildren: () => import('./workInstructionStepRelation/workInstructionStepRelation.module').then(m => m.WorkInstructionStepRelationModule)
      },
      {
        path: 'work-order-step-relation',
        loadChildren: () => import('./workOrderStepRelation/workOrderStepRelation.module').then(m => m.WorkOrderStepRelationModule)
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WorkInstructionRoutingModule {
  
  constructor() {
    // console.log('WorkInstruction Angular Router configured - 7 main routes migrated from UI-Router');
  }
}