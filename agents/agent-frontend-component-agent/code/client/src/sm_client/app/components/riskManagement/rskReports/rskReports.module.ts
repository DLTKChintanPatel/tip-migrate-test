import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { rskReportsState } from './rskReports.state';
import { RskReports } from "./rskReports.component";
import { RskTrackingReportModule } from "./rskTrackingReport/rskTrackingReport.module";


@NgModule({
    imports: [
        CommonModule,
        RskTrackingReportModule,
        UIRouterModule.forChild({
            states: [
                rskReportsState
            ]
        })
    ],
    declarations: [ RskReports ]
})

export class RskReportsModule {};