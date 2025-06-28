import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkOrderStepSpecificInstructionsState } from "./workOrderStepSpecificInstructions.state";
import { WorkInstructionSpecificInstructionsDataModule } from "./workOrderStepSpecificInstructionsData/workOrderStepSpecificInstructionsData.module";
import { WorkInstructionSpecificInstructionsListModule } from "./workOrderStepSpecificInstructionsList/workOrderStepSpecificInstructionsList.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      WorkInstructionSpecificInstructionsDataModule,
      WorkInstructionSpecificInstructionsListModule,
      UIRouterModule.forChild({
        states: [
            WorkOrderStepSpecificInstructionsState
        ]
      }),
    ],
  })
  class WorkOrderStepSpecificInstructionsModule { }
  
  export { WorkOrderStepSpecificInstructionsModule };