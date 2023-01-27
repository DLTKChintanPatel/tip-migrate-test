import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRSummaryAngularState } from "./gageRRSummaryAngular.state";
import { GageRRSummaryAngular } from "./gageRRSummaryAngular.component";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRSummaryAngularState
            ]
        }),
        FormsModule
    ],
    declarations: [ GageRRSummaryAngular ]
})

export class GageRRSummaryAngularModule {};