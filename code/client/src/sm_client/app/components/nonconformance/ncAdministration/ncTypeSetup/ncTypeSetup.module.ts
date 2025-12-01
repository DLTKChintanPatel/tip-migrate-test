import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { NcTypeSetup }  from './ncTypeSetup.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { NctypesetupnctypelistModule } from './ncTypeSetupNcTypeList/ncTypeSetupNcTypeList.module';
import { NcTypeSetupActivationModule } from './ncTypeSetupActivation/ncTypeSetupActivation.module';
import { NcTypeSetupIntegrationModule } from './ncTypeSetupIntegration/ncTypeSetupIntegration.module';
import { NcTypeSetupCodeUsageModule } from './ncTypeSetupCodeUsage/ncTypeSetupCodeUsage.module';
import { NcTypeSetupPopupModule } from './ncTypeSetupPopup/ncTypeSetupPopup.module';
import { NctypesetupvalidationModule } from './ncTypeSetupValidation/ncTypeSetupValidation.module';
import { NctypesetupvoidrevreassignModule } from './ncTypeSetupVoidRevReassign/ncTypeSetupVoidRevReassign.module';
import { NcTypeSetupNotificationsModule } from './ncTypeSetupNotifications/ncTypeSetupNotifications.module';
import { NctypesetupcommentsModule } from './ncTypeSetupComments/ncTypeSetupComments.module';
import { NcTypeSetupHistoryModule } from './ncTypeSetupHistory/ncTypeSetupHistory.module';
import { NcTypeSetupApprovalGroupModule } from './ncTypeSetupApprovalGroup/ncTypeSetupApprovalGroup.module';
import { NctypesetuptaskplantemplateModule } from "./ncTypeSetupTaskPlanTemplate/ncTypeSetupTaskPlanTemplate.module"; 
import { NctypesetupcatyperelationModule } from "./ncTypeSetupCATypeRelation/ncTypeSetupCaTypeRelation.module"; 
import { NctypesetupprocessreporttyperelationModule } from "./ncTypeSetupProcessReportTypeRelation/ncTypeSetupProcessReportTypeRelation.module"; 
import { NctypesetupcausecoderelationModule } from "./ncTypeSetupCauseCodeRelation/ncTypeSetupCauseCodeRelation.module";
import { NctypesetupdefectcoderelationModule } from "./ncTypeSetupDefectCodeRelation/ncTypeSetupDefectCodeRelation.module";
import { NcTypeSetupDispCodeRelationModule } from "./ncTypeSetupDispCodeRelation/ncTypeSetupDispCodeRelation.module";
import { NcTypeSetupUiConfigModule } from "./ncTypeSetupUiConfig/ncTypeSetupUiConfig.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NctypesetupnctypelistModule,
        NcTypeSetupActivationModule,
        NcTypeSetupIntegrationModule,
        NcTypeSetupCodeUsageModule,
        NcTypeSetupPopupModule,
        NctypesetupvalidationModule,
        NctypesetupvoidrevreassignModule,
        NcTypeSetupNotificationsModule,
        NctypesetupcommentsModule,
        NcTypeSetupHistoryModule,
        NcTypeSetupApprovalGroupModule,
        NctypesetuptaskplantemplateModule,
        NctypesetupcatyperelationModule,
        NctypesetupprocessreporttyperelationModule,
        NctypesetupcausecoderelationModule,
        NctypesetupdefectcoderelationModule,
        NcTypeSetupDispCodeRelationModule,
        NcTypeSetupUiConfigModule,
        NcTypeSetup
    ],
})
class NcTypeSetupModule { }

export { NcTypeSetupModule };
