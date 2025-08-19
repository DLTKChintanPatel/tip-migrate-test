import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { cmReportsState } from ...;
import { CmReports } from "./cmReports.component";
import { CmTrackingReportModule } from "./cmTrackingReport/cmTrackingReport.module";


@NgModule({
    imports: [
        CommonModule,
        CmTrackingReportModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ CmReports ]
})

export class CmReportsModule {};