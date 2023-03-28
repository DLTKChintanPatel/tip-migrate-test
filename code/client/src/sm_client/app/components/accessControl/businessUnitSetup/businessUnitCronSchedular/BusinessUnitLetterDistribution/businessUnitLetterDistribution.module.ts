import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { BusinessUnitLetterDistributionComponent } from "./businessUnitLetterDistribution.component";
import { businessUnitLetterDistributionState } from "./businessUnitLetterDistribution.state";
import { ScheduleModule } from "./schedule/schedule.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AgentLogModule,
        ScheduleModule,
        UIRouterModule.forChild({
            states: [
                businessUnitLetterDistributionState
            ]
        }),
    ],
    declarations: [ BusinessUnitLetterDistributionComponent ]
})
export class BusinessUnitLetterDistributionModule {};