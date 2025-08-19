import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { WorkOrderStepSpecificCriteriaState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ]
  })
  class WorkOrderStepSpecificCriteriaModule { }
  
  export { WorkOrderStepSpecificCriteriaModule };