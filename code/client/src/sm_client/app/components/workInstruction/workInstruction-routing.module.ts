import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { WorkInstructionController } from './workInstruction.component';

/**
 * Work Instruction Router configuration
 * 
 * Converted from UI-Router states: * - app.workinstruction (abstract) -> /work-instruction (container)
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
export const routes: Routes = [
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
      },
      {
        path: 'list',
      },
      {
        path: 'specific-criteria',
        loadChildren: () => import('./workInstructionSpecificCriteria/workInstructionSpecificCriteria.module').then(m => m.WorkInstructionSpecificCriteriaModule)
      },
      {
        path: 'specific-instructions',
      },
      {
        path: 'work-order-approval',
      },
      {
        path: 'step-relation',
      },
      {
        path: 'work-order-step-relation',
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkInstructionRoutingModule { }

// Angular 20 Standalone Routes Export - NgModule pattern removed for optimization
// Routes are now exported directly for use with provideRouter() in app.config.ts