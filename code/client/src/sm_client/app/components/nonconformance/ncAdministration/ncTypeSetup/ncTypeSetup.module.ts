import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetup }  from './ncTypeSetup.component';
import { ncTypeSetupState } from './ncTypeSetup.state';
import { NcTypeSetupNcTypeListModule } from './ncTypeSetupNcTypeList/ncTypeSetupNcTypeList.module';
import { NcTypeSetupActivationModule } from './ncTypeSetupActivation/ncTypeSetupActivation.module';
import { NcTypeSetupIntegrationModule } from './ncTypeSetupIntegration/ncTypeSetupIntegration.module';
import { NcTypeSetupCodeUsageModule } from './ncTypeSetupCodeUsage/ncTypeSetupCodeUsage.module';
import { NcTypeSetupPopupModule } from './ncTypeSetupPopup/ncTypeSetupPopup.module';
import { NcTypeSetupValidationModule } from './ncTypeSetupValidation/ncTypeSetupValidation.module';
// import { NcTypeSetupVoidRevisionReassignmentModule } from './ncTypeSetupVoidRevisionReassignment/ncTypeSetupVoidRevisionReassignment.module';
// import { NcTypeSetupNotificationsModule } from './ncTypeSetupNotifications/ncTypeSetupNotifications.module';
// import { NcTypeSetupCommentsModule } from './ncTypeSetupComments/ncTypeSetupComments.module';
// import { NcTypeSetupRelationsModule } from './ncTypeSetupRelations/ncTypeSetupRelations.module';
// import { NcTypeSetupUiConfigModule } from './uiConfig/uiConfig.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupState
      ]
    }),
    NcTypeSetupNcTypeListModule,
    NcTypeSetupActivationModule,
    NcTypeSetupIntegrationModule,
    NcTypeSetupCodeUsageModule,
    NcTypeSetupPopupModule,
    NcTypeSetupValidationModule,
    // NcTypeSetupVoidRevisionReassignmentModule,
    // NcTypeSetupNotificationsModule,
    // NcTypeSetupCommentsModule,
    // NcTypeSetupRelationsModule,
    // NcTypeSetupUiConfigModule,
  ],
  declarations: [ NcTypeSetup ],
  entryComponents: []
})
class NcTypeSetupModule { }

export { NcTypeSetupModule };
