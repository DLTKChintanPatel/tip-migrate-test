import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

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
import { DmtypeactivationModule } from "./dmTypeActivation/dmTypeActivation.module";
import { DmtypeapprovalgroupModule } from "./dmTypeApprovalGroup/dmTypeApprovalGroup.module";
import { DmtypecategoryrelationModule } from "./dmTypeCategoryRelation/dmTypeCategoryRelation.module";
import { DmtypecodeusageModule } from "./dmTypeCodeUsage/dmTypeCodeUsage.module";
import { DmtypecommentsModule } from "./dmTypeComments/dmTypeComments.module";
import { DmtypeescalationModule } from "./dmTypeEscalation/dmTypeEscalation.module";
import { DmTypeHistoryModule } from "./dmTypeHistory/dmTypeHistory.module";
import { DmtypeintegrationModule } from "./dmTypeIntegration/dmTypeIntegration.module";
import { DmTypeListModule } from "./dmTypeList/dmTypeList.module";
import { DmtypevalidationModule } from "./dmTypeValidation/dmTypeValidation.module";
import { DmtypevoidrevreassignModule } from "./dmTypeVoidRevReassign/dmTypeVoidRevReassign.module";
import { DmTypeUiConfigModule } from './dmTypeUiConfig/dmTypeUiConfig.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DmtypevoidrevreassignModule, DmtypevalidationModule,
        DmTypeListModule,
        DmtypeintegrationModule,
        DmTypeHistoryModule,
        DmtypeescalationModule,
        DmtypecommentsModule,
        DmtypecodeusageModule,
        DmtypecategoryrelationModule,
        DmtypeapprovalgroupModule,
        DmtypeactivationModule,
        DmTypeUiConfigModule,
        DmType
    ],
})
export class DmTypeModule {}
