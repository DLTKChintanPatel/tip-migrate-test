import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { MdManufacturingPlanSpecificInstructionQueryModule } from "./MdMfgSpecificInstructionQuery/mdMfgSpecificInstructionQuery.module";
import { MdManufacturingPlanSpecificInstructionListModule } from "./MdMfgSpecificInstructionList/mdMfgSpecificInstructionList.module";
import { MdManufacturingPlanSpecificInstructionDetailsModule } from "./MdMfgSpecificInstructionDetails/mdMfgSpecificInstructionDetails.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    MdManufacturingPlanSpecificInstructionQueryModule,
    MdManufacturingPlanSpecificInstructionListModule,
    MdManufacturingPlanSpecificInstructionDetailsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    component: MdManufacturingPlanSpecificInstructionQueryModule
  }
])
  
  ],
})
class MdManufacturingPlanSpecificInstructionsModule { }

export { MdManufacturingPlanSpecificInstructionsModule };