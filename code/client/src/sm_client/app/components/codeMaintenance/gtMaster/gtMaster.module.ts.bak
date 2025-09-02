import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GtMasterComponent } from "./gtMaster.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GtMasterGridViewModule } from "./gtMasterGridview/gtMasterGridview.module";
import { GtMasterIdentificationModule } from "./gtMasterIdentification/gtMasterIdentification.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GtMasterPropertyRecordModule } from "./gtMasterPropertyRecord/gtMasterPropertyRecord.module";
import { GtMasterStockRoomLocationModule } from "./gtMasterStockRoomLocation/gtMasterStockRoomLocation.module";
import { GtMasterTestStationModule } from "./gtMasterTestStation/gtMasterTestStation.module";
import { GtMasterStandardToolNumberRelationModule } from "./gtMasterStandardToolNumberRelation/gtMasterStandardToolNumberRelation.module";
import { GtMasterCalibrationModule } from "./gtMasterCalibration/gtMasterCalibration.module";
import { GtMasterPreventiveMaintenanceModule } from "./gtMasterPreventiveMaintenance/gtMasterPreventiveMaintenance.module";
import { GtMasterToolStatusModule } from "./gtMasterToolStatus/gtMasterToolStatus.module";
import { GtMasterViewTransactionModule } from "./gtMasterViewTransaction/gtMasterViewTransaction.module";
import { GtMasterRevisionHistoryModule } from "./gtMasterRevisionHistory/gtMasterRevisionHistory.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { GtMasterToolUsageModule } from "./gtMasterToolUsage/gtMasterToolUsage.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipEmailReportModule } from 'src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.module';

@NgModule({
    imports: [
        CommonModule,
        TipAuditTrailModule,
        TipDownloadFileModule,
        FormsModule,
        TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipInfoDrilldownModule,
        GtMasterGridViewModule,
        GtMasterIdentificationModule,
        GtMasterPropertyRecordModule,
        GtMasterStockRoomLocationModule,
        GtMasterStandardToolNumberRelationModule,
        GtMasterTestStationModule,
        GtMasterCalibrationModule,
        GtMasterToolStatusModule,
        GtMasterPreventiveMaintenanceModule,
        GtMasterToolStatusModule,
        GtMasterToolUsageModule,
        GtMasterViewTransactionModule,
        GtMasterRevisionHistoryModule,
        TipAttachmentBarModule,
        TipEmailReportModule,
        GtMasterComponent
    ],
})

class GtMasterModule {};
export { GtMasterModule };
