import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { cmReportsState } from './cmReports.state';
import { CmReports } from "./cmReports.component";
import { CmTrackingReportModule } from "./cmTrackingReport/cmTrackingReport.module";


@NgModule({
    imports: [
        CommonModule,
        CmTrackingReportModule,
        UIRouterModule.forChild({
            states: [
                cmReportsState
            ]
        })
    ],
    declarations: [ CmReports ]
})

export class CmReportsModule {};