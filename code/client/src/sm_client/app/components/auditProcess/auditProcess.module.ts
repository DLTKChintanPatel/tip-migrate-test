import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { AuditProcessComponent } from "./auditProcess.component";
import { AuditListModule } from "./auditList/auditList.module";
import { AuditIdentificationModule } from "./auditIdentification/auditIdentification.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipEmailReportModule } from "../tipBasicComponents/tip-email-report/tip-email-report.module";
import { TipDownloadFileModule } from './../tipBasicComponents/tip-download-file/tip-download-file.module';
import { OfflineAuditModule } from "./offlineAudit/offlineAudit.module";
import { AuditResultModule } from "./auditResult/auditResult.module";
import { FormsModule } from "@angular/forms";
import { TipPopupModule } from "../tipBasicComponents/tip-popup/tip-popup.module";
// TipNavigationBarModule import removed - invalid reference

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipInfoDrilldownModule,
        TipAuditTrailModule,
        TipEmailReportModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,AuditListModule,
        AuditIdentificationModule,
        AuditResultModule,
        OfflineAuditModule,
        TipPopupModule
    ],
    declarations: [AuditProcessComponent],})
class AuditProcessModule {};
export { AuditProcessModule };
