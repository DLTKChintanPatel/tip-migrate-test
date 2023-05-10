import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkInstructionSpecificInstructionsDataState } from "./workOrderStepSpecificInstructionsData.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            WorkInstructionSpecificInstructionsDataState
        ]
      }),
    ],
  })
  class WorkInstructionSpecificInstructionsDataModule { }
  
  export { WorkInstructionSpecificInstructionsDataModule };