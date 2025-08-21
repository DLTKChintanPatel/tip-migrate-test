import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CmTypeListModule } from "./cmTypeList/cmTypeList.module";
import { CmTypeActivationModule } from "./cmTypeActivation/cmTypeActivation.module";
import { CmTypeValidationModule } from "./cmTypeValidation/cmTypeValidation.module";
import { CmTypeIntegrationModule } from "./cmTypeIntegration/cmTypeIntegration.module";
import { CmTypeVoidRevisionReassignModule } from "./cmTypeVoidRevisionReassign/cmTypeVoidRevisionReassign.module";
import { CmTypeRelationsModule } from "./cmTypeRelations/cmTypeRelations.module";
import { CmTypeNotificationsModule } from "./cmtypenotifications/cmTypeNotifications.module";
import { CmTypeCommentsModule } from "./cmTypeComments/cmTypeComments.module";
import { CmTypeComponent } from "./cmType.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CmTypeUiConfigModule } from './uiConfig/uiConfig.module';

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CmTypeComponent
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class CmTypeModule { }

export { CmTypeModule };
