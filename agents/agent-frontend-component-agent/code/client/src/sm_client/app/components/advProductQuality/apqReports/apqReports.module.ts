import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { apqReportsState } from './apqReports.state';
import { ApqReports } from "./apqReports.component";
import { ApqTrackingReportModule } from "./apqTrackingReport/apqTrackingReport.module";


@NgModule({
    imports: [
        CommonModule,
        ApqTrackingReportModule,
        UIRouterModule.forChild({
            states: [
                apqReportsState
            ]
        })
    ],
    declarations: [ ApqReports ]
})

export class ApqReportsModule {};