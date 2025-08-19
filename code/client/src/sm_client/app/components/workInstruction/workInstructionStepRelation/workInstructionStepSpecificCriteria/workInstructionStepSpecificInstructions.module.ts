import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { WorkInstructionStepSpecificCriteriaState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ]
  })
  class WorkInstructionStepSpecificCriteriaModule { }
  
  export { WorkInstructionStepSpecificCriteriaModule };