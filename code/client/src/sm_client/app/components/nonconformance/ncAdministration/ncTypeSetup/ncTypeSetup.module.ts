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
import { NcTypeSetupVoidRevReassignModule } from './ncTypeSetupVoidRevReassign/ncTypeSetupVoidRevReassign.module';
import { NcTypeSetupNotificationsModule } from './ncTypeSetupNotifications/ncTypeSetupNotifications.module';
import { NcTypeSetupCommentsModule } from './ncTypeSetupComments/ncTypeSetupComments.module';
import { NcTypeSetupHistoryModule } from './ncTypeSetupHistory/ncTypeSetupHistory.module';
import { NcTypeSetupApprovalGroupModule } from './nctypeSetupApprovalGroup/nctypeSetupApprovalGroup.module';
import { NcTypeSetupTaskPlanTemplateModule } from "./ncTypeSetupTaskPlanTemplate/ncTypeSetupTaskPlanTemplate.module"; 
import { NcTypeSetupCaTypeRelationModule } from "./ncTypeSetupCaTypeRelation/ncTypeSetupCaTypeRelation.module"; 
import { NcTypeSetupProcessReportTypeRelationModule } from "./ncTypeSetupProcessReportTypeRelation/ncTypeSetupProcessReportTypeRelation.module"; 
import { NcTypeSetupCauseCodeRelationModule } from "./ncTypeSetupCauseCodeRelation/ncTypeSetupCauseCodeRelation.module";
import { NcTypeSetupDefectCodeRelationModule } from "./ncTypeSetupDefectCodeRelation/ncTypeSetupDefectCodeRelation.module";
import { NcTypeSetupDispCodeRelationModule } from "./ncTypeSetupDispCodeRelation/ncTypeSetupDispCodeRelation.module";
import { NcTypeSetupUiConfigModule } from './ncTypeSetupUiConfig/ncTypeSetupUiConfig.module';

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
    NcTypeSetupVoidRevReassignModule,
    NcTypeSetupNotificationsModule,
    NcTypeSetupCommentsModule,
    NcTypeSetupHistoryModule,
    NcTypeSetupApprovalGroupModule,
    NcTypeSetupTaskPlanTemplateModule,
    NcTypeSetupCaTypeRelationModule,
    NcTypeSetupProcessReportTypeRelationModule,
    NcTypeSetupCauseCodeRelationModule,
    NcTypeSetupDefectCodeRelationModule,
    NcTypeSetupDispCodeRelationModule,
    NcTypeSetupUiConfigModule,
  ],
  declarations: [ NcTypeSetup ],
  entryComponents: []
})
class NcTypeSetupModule { }

export { NcTypeSetupModule };
