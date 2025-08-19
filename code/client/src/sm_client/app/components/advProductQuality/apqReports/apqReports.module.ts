import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { apqReportsState } from ...;
import { ApqReports } from "./apqReports.component";
import { ApqTrackingReportModule } from "./apqTrackingReport/apqTrackingReport.module";


@NgModule({
    imports: [
        CommonModule,
        ApqTrackingReportModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ ApqReports ]
})

export class ApqReportsModule {};