import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRSummaryAngularState } from "./gageRRSummaryAngular.state";
import { GageRRSummaryAngular } from "./gageRRSummaryAngular.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRSummaryAngularState
            ]
        })
    ],
    declarations: [ GageRRSummaryAngular ]
})

export class GageRRSummaryAngularModule {};