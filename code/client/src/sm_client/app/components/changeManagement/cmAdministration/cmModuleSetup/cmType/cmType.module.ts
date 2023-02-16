import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { CmTypeListModule } from "./cmTypeList/cmTypeList.module";
import { CmTypeActivationModule } from "./cmTypeActivation/cmTypeActivation.module";
import { CmTypeValidationModule } from "./cmTypeValidation/cmTypeValidation.module";
import { CmTypeIntegrationModule } from "./cmTypeIntegration/cmTypeIntegration.module";
import { CmTypeVoidRevisionReassignModule } from "./cmTypeVoidRevisionReassign/cmTypeVoidRevisionReassign.module";
import { CmTypeRelationsModule } from "./cmTypeRelations/cmTypeRelations.module";
import { CmTypeNotificationsModule } from "./cmtypenotifications/cmTypeNotifications.module";
import { CmTypeCommentsModule } from "./cmTypeComments/cmTypeComments.module";
import { CmTypeComponent } from "./cmType.component";
import { cmTypeState } from "./cmType.state";
import { CmTypeUiConfigModule } from "./uiConfig/uiConfig.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    CmTypeListModule,
    CmTypeActivationModule,
    CmTypeIntegrationModule,
    CmTypeValidationModule,
    CmTypeVoidRevisionReassignModule,
    CmTypeRelationsModule,
    CmTypeNotificationsModule,
    CmTypeCommentsModule,
    CmTypeUiConfigModule,
    UIRouterModule.forChild({
      states: [ cmTypeState ],
    }),
  ],
  declarations: [ CmTypeComponent ],
  entryComponents: []
})
class CmTypeModule { }

export { CmTypeModule };
