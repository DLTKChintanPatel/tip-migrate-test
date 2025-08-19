import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { rskReportsState } from ...;
import { RskReports } from "./rskReports.component";
import { RskTrackingReportModule } from "./rskTrackingReport/rskTrackingReport.module";


@NgModule({
    imports: [
        CommonModule,
        RskTrackingReportModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ RskReports ]
})

