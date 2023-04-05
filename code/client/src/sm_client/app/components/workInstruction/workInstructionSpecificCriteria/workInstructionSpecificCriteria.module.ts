import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { workInstructionSpecificCriteriaState } from "./workInstructionSpecificCriteria.state"
import { WorkInstructionSpecCritDetailModule } from "./workInstructionSpecCritDetail/workInstructionSpecCritDetail.module";
import { WorkInstructionSpecCritListModule } from "./workInstructionSpecCritList/workInstructionSpecCritList.module";
import { WorkInstructionSpecCritReviewModule } from "./workInstructionSpecCritReview/workInstructionSpecCritReview.module";
import { WorkInstructionSpecCritUsageModule } from "./workInstructionSpecCritUsage/workInstructionSpecCritUsage.module"

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      WorkInstructionSpecCritDetailModule,
      WorkInstructionSpecCritListModule,
      WorkInstructionSpecCritReviewModule,
      WorkInstructionSpecCritUsageModule,
      UIRouterModule.forChild({
        states: [
            workInstructionSpecificCriteriaState
        ]
      }),
    ],
    entryComponents: []
  })
  class WorkInstructionSpecificCriteriaModule { }
  
  export { WorkInstructionSpecificCriteriaModule };