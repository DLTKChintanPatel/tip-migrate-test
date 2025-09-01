import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
//, MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
//, MIGRATION: State import disabled
import { WorkInstructionStepSpecCritDetailModule } from "./workInstructionStepSpecCritDetail/workInstructionsStepSpecCritDetail.module";
import { WorkInstructionStepSpecCritListModule } from "./workInstructionStepSpecCritList/workInstructionStepSpecCritList.module";
// MIGRATION: Module disabled - workInstructionStepSpecCritReview.module.ts missing
import { WorkInstructionStepSpecCritUsageModule } from "./workInstructionStepSpecCritUsage/workInstructionStepSpecCritUsage.module";
import { WorkInstructionStepSpecificCriteriaComponent } from './workInstructionStepSpecificCriteria.component';

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      WorkInstructionStepSpecCritDetailModule,
      WorkInstructionStepSpecCritListModule,
      // WorkInstructionStepSpecCritReviewModule, // Module file missing
      WorkInstructionStepSpecCritUsageModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
   path: '',
    component: WorkInstructionStepSpecificCriteriaComponent
  }
])
    ],
    declarations: [
        WorkInstructionStepSpecificCriteriaComponent
    ],
  })
  class WorkInstructionStepSpecificCriteriaModule { }
  
  export { WorkInstructionStepSpecificCriteriaModule };