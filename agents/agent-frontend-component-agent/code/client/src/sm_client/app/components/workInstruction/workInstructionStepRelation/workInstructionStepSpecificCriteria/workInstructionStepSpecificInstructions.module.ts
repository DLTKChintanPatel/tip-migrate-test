import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkInstructionStepSpecificCriteriaState } from "./workInstructionStepSpecificCriteria.state";
import { WorkInstructionStepSpecCritDetailModule } from "./workInstructionStepSpecCritDetail/workInstructionsStepSpecCritDetail.module";
import { WorkInstructionStepSpecCritListModule } from "./workInstructionStepSpecCritList/workInstructionStepSpecCritList.module";
import { WorkInstructionStepSpecCritReviewModule } from "./workInstructionStepSpecCritReview/workInstructionStepSpecCritReview.component";
import { WorkInstructionStepSpecCritUsageModule } from "./workInstructionStepSpecCritUsage/workInstructionStepSpecCritUsage.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      WorkInstructionStepSpecCritDetailModule,
      WorkInstructionStepSpecCritListModule,
      WorkInstructionStepSpecCritReviewModule,
      WorkInstructionStepSpecCritUsageModule,
      UIRouterModule.forChild({
        states: [
            WorkInstructionStepSpecificCriteriaState
        ]
      }),
    ],
  })
  class WorkInstructionStepSpecificCriteriaModule { }
  
  export { WorkInstructionStepSpecificCriteriaModule };