import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { workOrderStepSpecCritReviewState } from "./workOrderStepSpecCritReview.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            workOrderStepSpecCritReviewState
        ]
      }),
    ],
  })
  class WorkOrderStepSpecCritReviewModule { }
  
  export { WorkOrderStepSpecCritReviewModule };