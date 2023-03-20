import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { BusinessUnitSrMonthlyResultComponent } from "./businessUnitSrMonthlyResult.component";
import { businessUnitSrMonthlyResultState } from "./businessUnitSrMonthlyResult.state";
import { CalculateSrModule } from "./calculateSr/calculateSr.module";
import { ScheduleModule } from "./schedule/schedule.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AgentLogModule,
        ScheduleModule,
        CalculateSrModule,
        UIRouterModule.forChild({
            states: [
                businessUnitSrMonthlyResultState
            ]
        }),
    ],
    declarations: [ BusinessUnitSrMonthlyResultComponent ]
})
export class BusinessUnitSrMonthlyResultModule {};