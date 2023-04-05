import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { workInstructionStepSpecificInstructionsDataState } from "./workInstructionStepSpecificInstructionsData.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        workInstructionStepSpecificInstructionsDataState
      ]
    }),
  ],
  entryComponents: []
})
class WorkInstructionSpecificInstructionsDataModule { }

export { WorkInstructionSpecificInstructionsDataModule };