import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
//, MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
//, MIGRATION: State import disabled
import { WorkInstructionSpecificInstructionsListModule } from "./workInstructionStepSpecificInstructionsList/workInstructionStepSpecificInstructionsList.module"
import { WorkInstructionSpecificInstructionsDataModule } from "./workInstructionStepSpecificInstructionsData/workInstructionStepSpecificInstructionsData.module";
import { WorkInstructionStepSpecificInstructionsComponent } from './workInstructionStepSpecificInstructions.component';

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      WorkInstructionSpecificInstructionsListModule,
      WorkInstructionSpecificInstructionsDataModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
   path: '',
    component: WorkInstructionStepSpecificInstructionsComponent
  }
])
    ],
    declarations: [
        WorkInstructionStepSpecificInstructionsComponent
    ],
  })
  class WorkInstructionStepSpecificInstructionsModule { }
  
  export { WorkInstructionStepSpecificInstructionsModule };