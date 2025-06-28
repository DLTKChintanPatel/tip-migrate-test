import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkOrderStepSpecificCriteriaState } from "./workOrderStepSpecificCriteria.state";
import { WorkOrderStepSpecCritDetailModule } from "./workOrderStepSpecCritDetail/workOrderStepSpecCritDetail.module";
import { WorkOrderStepSpecCritListModule } from "./workOrderStepSpecCritList/workOrderStepSpecCritList.module";
import { WorkOrderStepSpecCritReviewModule } from "./workOrderStepSpecCritReview/workOrderStepSpecCritReview.module";
import { WorkOrderStepSpecCritUsageModule } from "./workOrderStepSpecCritUsage/workOrderStepSpecCritUsage.module";
@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      WorkOrderStepSpecCritDetailModule,
      WorkOrderStepSpecCritListModule, 
      WorkOrderStepSpecCritReviewModule,
      WorkOrderStepSpecCritUsageModule,
      UIRouterModule.forChild({
        states: [
            WorkOrderStepSpecificCriteriaState
        ]
      }),
    ],
  })
  class WorkOrderStepSpecificCriteriaModule { }
  
  export { WorkOrderStepSpecificCriteriaModule };