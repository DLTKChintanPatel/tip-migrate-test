import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { BusinessUnitPoDetailComponent } from "./businessUnitPoDetail.component";
import { businessUnitPoDetailState } from "./businessUnitPoDetail.state";
import { OptionsModule } from "./options/options.module";
import { ScheduleModule } from "./schedule/schedule.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AgentLogModule,
        ScheduleModule,
        OptionsModule,
        UIRouterModule.forChild({
            states: [
                businessUnitPoDetailState
            ]
        }),
    ],
    declarations: [ BusinessUnitPoDetailComponent ]
})
export class BusinessUnitPoDetailModule {};