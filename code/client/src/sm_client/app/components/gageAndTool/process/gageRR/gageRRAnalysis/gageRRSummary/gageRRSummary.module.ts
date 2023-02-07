import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRSummaryState } from "./gageRRSummary.state";
import { GageRRSummary } from "./gageRRSummary.component";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRSummaryState
            ]
        }),
        FormsModule
    ],
    declarations: [ GageRRSummary ]
})

export class GageRRSummaryModule {};