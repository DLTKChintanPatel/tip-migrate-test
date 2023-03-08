import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanSpecificInstructionsDetailsState } from "./MdMfgSpecificInstructionDetails.state";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanSpecificInstructionsDetailsState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanSpecificInstructionDetailsModule { }

export { MdManufacturingPlanSpecificInstructionDetailsModule };