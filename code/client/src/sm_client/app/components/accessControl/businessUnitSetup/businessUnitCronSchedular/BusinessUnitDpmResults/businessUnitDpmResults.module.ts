import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { BusinessUnitDpmResultsComponent } from "./businessUnitDpmResults.component";
import { businessUnitDpmResultsState } from "./businessUnitDpmResults.state";
import { ScheduleModule } from "./schedule/schedule.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AgentLogModule,
        ScheduleModule,
        UIRouterModule.forChild({
            states: [
                businessUnitDpmResultsState
            ]
        }),
    ],
    declarations: [ BusinessUnitDpmResultsComponent ]
})
export class BusinessUnitDpmResultsModule {};