import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { WorkInstructionSpecificInstructionsListState } from "./workOrderStepSpecificInstructionsList.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            WorkInstructionSpecificInstructionsListState
        ]
      }),
    ],
  })
  class WorkInstructionSpecificInstructionsListModule { }
  
  export { WorkInstructionSpecificInstructionsListModule };