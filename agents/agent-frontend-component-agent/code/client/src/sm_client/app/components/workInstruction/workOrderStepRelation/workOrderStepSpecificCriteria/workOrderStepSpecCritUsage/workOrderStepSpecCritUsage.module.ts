import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkOrderStepSpecCritUsageState } from "./workOrderStepSpecCritUsage.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            WorkOrderStepSpecCritUsageState
        ]
      }),
    ],
  })
  class WorkOrderStepSpecCritUsageModule { }
  
  export { WorkOrderStepSpecCritUsageModule };