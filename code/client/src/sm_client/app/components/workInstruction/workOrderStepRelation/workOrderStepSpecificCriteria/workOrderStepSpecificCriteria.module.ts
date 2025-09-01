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
import { WorkOrderStepSpecCritDetailModule } from "./workOrderStepSpecCritDetail/workOrderStepSpecCritDetail.module";
import { WorkOrderStepSpecCritListModule } from "./workOrderStepSpecCritList/workOrderStepSpecCritList.module";
import { WorkOrderStepSpecCritReviewModule } from "./workOrderStepSpecCritReview/workOrderStepSpecCritReview.module";
import { WorkOrderStepSpecCritUsageModule } from "./workOrderStepSpecCritUsage/workOrderStepSpecCritUsage.module";
import { WorkOrderStepSpecificCriteriaComponent } from './workOrderStepSpecificCriteria.component';

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      WorkOrderStepSpecCritDetailModule,
      WorkOrderStepSpecCritListModule, 
      WorkOrderStepSpecCritReviewModule,
      WorkOrderStepSpecCritUsageModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
   path: '',
    component: WorkOrderStepSpecificCriteriaComponent
  }
])
    ],
    declarations: [
        WorkOrderStepSpecificCriteriaComponent
    ],
  })
  class WorkOrderStepSpecificCriteriaModule { }
  
  export { WorkOrderStepSpecificCriteriaModule };