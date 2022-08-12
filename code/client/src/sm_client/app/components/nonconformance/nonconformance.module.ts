import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { NcAdministrationModule } from "./ncAdministration/ncAdministration.module";
import { NonconformanceComponent } from "./nonconformance.component";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";

@NgModule({
    imports: [
        CommonModule,
        TipAuditTrailModule,
        NcAdministrationModule,
    ],
    declarations: [NonconformanceComponent],
})

export class NonconformanceModule {};