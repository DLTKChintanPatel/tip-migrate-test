import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { BusinessUnitRiRoutingsComponent } from "./businessUnitRiRoutings.component";
import { businessUnitRiRoutingsState } from "./businessUnitRiRoutings.state";
import { ScheduleModule } from "./schedule/schedule.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AgentLogModule,
        ScheduleModule,
        UIRouterModule.forChild({
            states: [
                businessUnitRiRoutingsState
            ]
        }),
    ],
    declarations: [ BusinessUnitRiRoutingsComponent ]
})
export class BusinessUnitRiRoutingsModule {};