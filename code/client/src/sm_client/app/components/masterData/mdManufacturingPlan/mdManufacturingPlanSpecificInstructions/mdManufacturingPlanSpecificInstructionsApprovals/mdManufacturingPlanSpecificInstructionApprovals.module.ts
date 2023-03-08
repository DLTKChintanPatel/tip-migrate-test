import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanSpecificInstructionsApprovalsState } from "./mdManufacturingPlanSpecificInstructionsApprovals.state";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanSpecificInstructionsApprovalsState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanSpecificInstructionsApprovalsModule { }

export { MdManufacturingPlanSpecificInstructionsApprovalsModule };