import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRAnalysisState } from "./gageRRAnalysis.state";
import { GageRRAnalysis } from "./gageRRAnalysis.component";
import { GageRRSummaryModule } from "./gageRRSummary/gageRRSummary.module";
import { GageRRAppraiserModule } from "./gageRRAppraiser/gageRRAppraiser.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRAnalysisState
            ]
        }),
        GageRRSummaryModule,
        GageRRAppraiserModule
    ],
    declarations: [ GageRRAnalysis ]
})

export class GageRRAnalysisModule {};