import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRAnalysisAngularState } from "./gageRRAnalysisAngular.state";
import { GageRRAnalysisAngular } from "./gageRRAnalysisAngular.component";
import { GageRRSummaryAngularModule } from "./gageRRSummaryAngular/gageRRSummaryAngular.module";
import { GageRRAppraiserAngularModule } from "./gageRRAppraiserAngular/gageRRAppraiserAngular.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRAnalysisAngularState
            ]
        }),
        GageRRSummaryAngularModule,
        GageRRAppraiserAngularModule
    ],
    declarations: [ GageRRAnalysisAngular ]
})

export class GageRRAnalysisAngularModule {};