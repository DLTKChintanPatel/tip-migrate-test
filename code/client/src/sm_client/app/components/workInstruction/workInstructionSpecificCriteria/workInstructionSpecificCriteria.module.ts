import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
//, MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
//, MIGRATION: State import disabled - converted to Angular Router
// import { workInstructionSpecificCriteriaState } from "./workInstructionSpecificCriteria.state"
import { WorkInstructionSpecCritDetailModule } from "./workInstructionSpecCritDetail/workInstructionSpecCritDetail.module";
import { WorkInstructionSpecCritListModule } from "./workInstructionSpecCritList/workInstructionSpecCritList.module";
import { WorkInstructionSpecCritReviewModule } from "./workInstructionSpecCritReview/workInstructionSpecCritReview.module";
import { WorkInstructionSpecCritUsageModule } from "./workInstructionSpecCritUsage/workInstructionSpecCritUsage.module";
import { WorkInstructionSpecificCriteriaComponent } from './workInstructionSpecificCriteria.component';

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      WorkInstructionSpecCritDetailModule,
      WorkInstructionSpecCritListModule,
      WorkInstructionSpecCritReviewModule,
      WorkInstructionSpecCritUsageModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
   path: '',
    component: WorkInstructionSpecificCriteriaComponent
  }
])
    ],
    declarations: [
        WorkInstructionSpecificCriteriaComponent
    ]
  })
  class WorkInstructionSpecificCriteriaModule { }
  
  export { WorkInstructionSpecificCriteriaModule };