import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkInstructionStepSpecificInstructionsState } from "./workInstructionStepSpecificInstructions.state";
import { WorkInstructionSpecificInstructionsListModule } from "./workInstructionStepSpecificInstructionsList/workInstructionStepSpecificInstructionsList.module"
import { WorkInstructionSpecificInstructionsDataModule } from "./workInstructionStepSpecificInstructionsData/workInstructionStepSpecificInstructionsData.module"

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      WorkInstructionSpecificInstructionsListModule,
      WorkInstructionSpecificInstructionsDataModule,
      UIRouterModule.forChild({
        states: [
            WorkInstructionStepSpecificInstructionsState
        ]
      }),
    ],
  })
  class WorkInstructionStepSpecificInstructionsModule { }
  
  export { WorkInstructionStepSpecificInstructionsModule };