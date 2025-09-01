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
import { WorkInstructionSpecificInstructionsDataModule } from "./workOrderStepSpecificInstructionsData/workOrderStepSpecificInstructionsData.module";
import { WorkInstructionSpecificInstructionsListModule } from "./workOrderStepSpecificInstructionsList/workOrderStepSpecificInstructionsList.module";
import { WorkOrderStepSpecificInstructionsComponent } from './workOrderStepSpecificInstructions.component';

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      WorkInstructionSpecificInstructionsDataModule,
      WorkInstructionSpecificInstructionsListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
   path: '',
    component: WorkOrderStepSpecificInstructionsComponent
  }
])
    ],
    declarations: [
        WorkOrderStepSpecificInstructionsComponent
    ],
  })
  class WorkOrderStepSpecificInstructionsModule { }
  
  export { WorkOrderStepSpecificInstructionsModule };