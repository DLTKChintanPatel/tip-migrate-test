// // LINT_TAG FC073231BE781BCC43B19A812CAD90DC3DFC0AFD67904E1FCA40990E86B1F091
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
class MdManufacturingPlanOperationCodeDataCaptureModule { }

export { MdManufacturingPlanOperationCodeDataCaptureModule };
