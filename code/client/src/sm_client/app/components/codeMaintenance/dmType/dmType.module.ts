import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { DmType }  from './dmType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DmTypeActivationModule } from "./dmTypeActivation/dmTypeActivation.module";
import { DmTypeApprovalGroupModule } from "./dmTypeApprovalGroup/dmTypeApprovalGroup.module";
import { DmTypeCategoryRelationModule } from "./dmTypeCategoryRelation/dmTypeCategoryRelation.module";
import { DmTypeCodeUsageModule } from "./dmTypeCodeUsage/dmTypeCodeUsage.module";
import { DmTypeCommentsModule } from "./dmTypeComments/dmTypeComments.module";
import { DmTypeEscalationModule } from "./dmTypeEscalation/dmTypeEscalation.module";
import { DmTypeHistoryModule } from "./dmTypeHistory/dmTypeHistory.module";
import { DmTypeIntegrationModule } from "./dmTypeIntegration/dmTypeIntegration.module";
import { DmTypeListModule } from "./dmTypeList/dmTypeList.module";
import { DmTypeValidationModule } from "./dmTypeValidation/dmTypeValidation.module";
import { DmTypeVoidRevReassignModule } from "./dmTypeVoidRevReassign/dmTypeVoidRevReassign.module";
import { DmTypeUiConfigModule } from './dmTypeUiConfig/dmTypeUiConfig.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DmTypeVoidRevReassignModule, DmTypeValidationModule,
        DmTypeListModule,
        DmTypeIntegrationModule,
        DmTypeHistoryModule,
        DmTypeEscalationModule,
        DmTypeCommentsModule,
        DmTypeCodeUsageModule,
        DmTypeCategoryRelationModule,
        DmTypeApprovalGroupModule,
        DmTypeActivationModule,
        DmTypeUiConfigModule,
        DmType
    ],
})
export class DmTypeModule {}
