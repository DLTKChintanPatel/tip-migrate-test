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
        loadComponent: () => import('./workInstructionQuery/workInstructionQuery.component').then(m => m.WorkInstructionQueryComponent)
      },
      {
        path: 'list',
        loadComponent: () => import('./workInstructionList/workInstructionList.component').then(m => m.WorkInstructionListComponent)
      },
      {
        path: 'specific-criteria',
        loadChildren: () => import('./workInstructionSpecificCriteria/workInstructionSpecificCriteria.module').then(m => m.WorkInstructionSpecificCriteriaModule)
      },
      {
        path: 'specific-instructions',
        loadComponent: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructions.component').then(m => m.WorkInstructionSpecificInstructionsComponent)
      },
      {
        path: 'work-order-approval',
        loadComponent: () => import('./workOrderApproval/workOrderApproval.component').then(m => m.WorkOrderApprovalComponent)
      },
      {
        path: 'step-relation',
        loadComponent: () => import('./workInstructionStepRelation/workInstructionStepRelation.component').then(m => m.WorkInstructionStepRelationComponent)
      },
      {
        path: 'work-order-step-relation',
        loadComponent: () => import('./workOrderStepRelation/workOrderStepRelation.component').then(m => m.WorkOrderStepRelationComponent)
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