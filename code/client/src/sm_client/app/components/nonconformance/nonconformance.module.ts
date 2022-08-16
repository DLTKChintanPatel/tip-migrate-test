import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { NcAdministrationModule } from "./ncAdministration/ncAdministration.module";
import { NonconformanceComponent } from "./nonconformance.component";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipEmailReportModule } from "../tipBasicComponents/tip-email-report/tip-email-report.module";

@NgModule({
    imports: [
        CommonModule,
        TipAuditTrailModule,
        NcAdministrationModule,
        TipDownloadFileModule,
        TipEmailReportModule
    ],
    declarations: [NonconformanceComponent],
})

export class NonconformanceModule {};