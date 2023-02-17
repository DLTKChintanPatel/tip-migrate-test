import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeState } from "./caType.state";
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
    UIRouterModule.forChild({
      states: [
        caTypeState
      ]
    }),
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
    CaTypeUiConfigModule
  ],
  declarations: [ CaType ],
  entryComponents: []
})
class CaTypeModule { }

export { CaTypeModule };
