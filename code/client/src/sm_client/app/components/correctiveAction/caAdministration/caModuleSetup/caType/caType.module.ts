import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaType } from "./caType.component";
import { CaTypeListModule } from "./caTypeList/caTypeList.module";
import { CaTypeActivationModule } from "./activation/activation.module";
import { CaTypeIntegrationModule } from "./integration/integration.module";
import { CaTypeCodeUsageModule } from "./codeUsage/codeUsage.module";
import { CaTypeCaPopUpModule } from "./caPopUp/caPopUp.module";
import { CaTypeNotificationsModule } from "./caNotifications/caNotifications.module";
import { CaTypeValidationModule } from "./validation/validation.module";
import { CaTypeVoidRevisionReassignmentModule } from "./voidRevisionReassignment/voidRevisionReassignment.module";
import { CaTypeCommentsModule } from "./caTypeComments/caTypeComments.module";
import { CaTypeRelationsModule } from "./caTypeRelations/caTypeRelations.module";
// TODO: // CaTypeUiConfigModule // TODO: Module not found not found in component - commenting out
// import { // CaTypeUiConfigModule // TODO: Module not found } from './caType.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
    CaTypeListModule,
    CaTypeActivationModule,
    CaTypeIntegrationModule,
    CaTypeCodeUsageModule,
    CaTypeCaPopUpModule,
    CaTypeNotificationsModule,
    CaTypeValidationModule,
    CaTypeVoidRevisionReassignmentModule,
    CaTypeRelationsModule,
    CaTypeCommentsModule,
    // CaTypeUiConfigModule // TODO: Module not found
    ],
  declarations: [ CaType ],
  
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class CaTypeModule { }

export { CaTypeModule };
