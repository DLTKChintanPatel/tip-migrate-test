import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkOrderStepWorkOrderApprovalState } from "./workOrderStepWorkOrderApproval.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            WorkOrderStepWorkOrderApprovalState
        ]
      }),
    ],
  })
  class WorkOrderStepWorkOrderApprovalModule { }
  
  export { WorkOrderStepWorkOrderApprovalModule };