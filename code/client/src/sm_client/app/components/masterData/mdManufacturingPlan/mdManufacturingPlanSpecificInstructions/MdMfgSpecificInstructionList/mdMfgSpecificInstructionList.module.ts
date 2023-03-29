import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanSpecificInstructionListState } from "./mdMfgSpecificInstructionList.state";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanSpecificInstructionListState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanSpecificInstructionListModule { }

export { MdManufacturingPlanSpecificInstructionListModule };