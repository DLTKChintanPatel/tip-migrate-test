import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanSpecificInstructionQueryState } from "./mdMfgSpecificInstructionQuery.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanSpecificInstructionQueryState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanSpecificInstructionQueryModule { }

export { MdManufacturingPlanSpecificInstructionQueryModule };