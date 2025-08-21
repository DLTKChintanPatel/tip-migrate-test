import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { NcTypeSetup }  from './ncTypeSetup.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
import { NcTypeSetupUiConfigModule } from "./ncTypeSetupUiConfig/ncTypeSetupUiConfig.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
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
        NcTypeSetup
    ],
})
class NcTypeSetupModule { }

export { NcTypeSetupModule };
