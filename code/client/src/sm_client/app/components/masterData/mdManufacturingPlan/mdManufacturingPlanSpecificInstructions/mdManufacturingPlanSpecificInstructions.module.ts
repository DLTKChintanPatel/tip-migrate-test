import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdManufacturingPlanSpecificInstructionsState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
  
})
class MdManufacturingPlanSpecificInstructionsModule { }

export { MdManufacturingPlanSpecificInstructionsModule };