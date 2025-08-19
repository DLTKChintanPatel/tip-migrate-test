import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { BusinessUnitDpmResultsComponent } from "./businessUnitDpmResults.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { businessUnitDpmResultsState } from ...;
import { ScheduleModule } from "./schedule/schedule.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AgentLogModule,
        ScheduleModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ BusinessUnitDpmResultsComponent ]
})
export class BusinessUnitDpmResultsModule {};