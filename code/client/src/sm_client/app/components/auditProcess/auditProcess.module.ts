import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { AuditProcessComponent } from "./auditProcess.component";
import { AuditListModule } from "./auditList/auditList.module";
import { AuditIdentificationModule } from "./auditIdentification/auditIdentification.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipEmailReportModule } from "src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.module";
import { TipDownloadFileModule } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module';
import { OfflineAuditModule } from "./offlineAudit/offlineAudit.module";
import { AuditResultModule } from "./auditResult/auditResult.module";
import { FormsModule } from "@angular/forms";
import { TipPopupModule } from "src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.module";
// TipNavigationBarModule import removed - invalid reference

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipInfoDrilldownModule,
        TipAuditTrailModule,
        TipEmailReportModule,
        TipDownloadFileModule,
        RouterModule,
        GridModule, AuditListModule,
        AuditIdentificationModule,
        AuditResultModule,
        OfflineAuditModule,
        TipPopupModule,
        AuditProcessComponent
    ],
})
export class AuditProcessModule {}
