import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkOrderStepSpecCritListState } from "./workOrderStepSpecCritList.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            WorkOrderStepSpecCritListState
        ]
      }),
    ],
  })
  class WorkOrderStepSpecCritListModule { }
  
  export { WorkOrderStepSpecCritListModule };