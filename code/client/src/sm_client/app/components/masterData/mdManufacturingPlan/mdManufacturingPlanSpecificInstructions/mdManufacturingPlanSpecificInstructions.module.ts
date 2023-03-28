import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanSpecificInstructionsState } from "./mdManufacturingPlanSpecificInstructions.state";
import { MdManufacturingPlanSpecificInstructionQueryModule } from "./MdMfgSpecificInstructionQuery/mdMfgSpecificInstructionQuery.module";
import { MdManufacturingPlanSpecificInstructionListModule } from "./MdMfgSpecificInstructionList/mdMfgSpecificInstructionList.module";
import { MdManufacturingPlanSpecificInstructionDetailsModule } from "./MdMfgSpecificInstructionDetails/mdMfgSpecificInstructionDetails.module";
import { MdManufacturingPlanSpecificInstructionsApprovalsModule } from "./mdManufacturingPlanSpecificInstructionsApprovals/mdManufacturingPlanSpecificInstructionApprovals.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    MdManufacturingPlanSpecificInstructionQueryModule,
    MdManufacturingPlanSpecificInstructionListModule,
    MdManufacturingPlanSpecificInstructionDetailsModule,
    MdManufacturingPlanSpecificInstructionsApprovalsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanSpecificInstructionsState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanSpecificInstructionsModule { }

export { MdManufacturingPlanSpecificInstructionsModule };