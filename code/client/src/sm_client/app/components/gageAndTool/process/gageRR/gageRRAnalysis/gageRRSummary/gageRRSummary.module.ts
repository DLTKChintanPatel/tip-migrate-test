import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { gageRRSummaryState } from ...;
import { GageRRSummary } from "./gageRRSummary.component";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        FormsModule
    ],
    declarations: [ GageRRSummary ]
})

export class GageRRSummaryModule {};