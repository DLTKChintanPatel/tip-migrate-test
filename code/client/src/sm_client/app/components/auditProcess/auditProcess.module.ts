import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { auditProcessState } from "./auditProcess.state";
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
import { TipNavigationBarModule } from "../tipBasicComponents/tip-nav-bar-1/tip-nav-bar.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipInfoDrilldownModule,
        TipAuditTrailModule,
        TipEmailReportModule,
        TipDownloadFileModule,
        UIRouterModule.forChild({
            states: [auditProcessState]
        }),
        GridModule,
        AuditListModule,
        AuditIdentificationModule,
        AuditResultModule,
        OfflineAuditModule,
        TipPopupModule,
        TipNavigationBarModule
    ],
    declarations: [AuditProcessComponent]
})
class AuditProcessModule {};
export { AuditProcessModule };
