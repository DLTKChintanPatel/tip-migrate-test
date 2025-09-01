// // LINT_TAG 8E2130CBBEDB3DC67CACC8B57E3EA24AE64F1B8855F9AD5880A9B741186C5C4D
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // No component found
  
  ],
})
class MdManufacturingPlanOperationCodeDetailsModule { }

export { MdManufacturingPlanOperationCodeDetailsModule };
