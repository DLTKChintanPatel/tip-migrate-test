import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeState } from ...;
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
import { CaTypeUiConfigModule } from "./caTypeUiConfig/caTypeUiConfig.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    CaTypeListModule,
    CaTypeActivationModule,
    CaTypeIntegrationModule,
    CaTypeCodeUsageModule,
    CaTypeCaPopUpModule,
    CaTypeNotificationsModule,
    CaTypeValidationModule,
    CaTypeVoidRevisionReassignmentModule,
    CaTypeRelationsModule,
    CaTypeCommentsModule,
    CaTypeUiConfigModule
  ],
  declarations: [ CaType ],
  
})
class CaTypeModule { }

export { CaTypeModule };
