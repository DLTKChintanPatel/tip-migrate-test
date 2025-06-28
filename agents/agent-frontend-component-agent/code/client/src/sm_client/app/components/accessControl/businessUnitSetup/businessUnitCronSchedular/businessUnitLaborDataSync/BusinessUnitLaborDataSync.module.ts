import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { BusinessUnitLaborDataSyncComponent } from "./businessUnitLaborDataSync.component";
import { businessUnitLaborDataSyncState } from "./businessUnitLaborDataSync.state";
import { MaintainenceModule } from "./maintainence/maintainence.module";
import { OptionsModule } from "./options/options.module";
import { ScheduleModule } from "./schedule/schedule.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AgentLogModule,
        ScheduleModule,
        OptionsModule,
        MaintainenceModule,
        UIRouterModule.forChild({
            states: [
                businessUnitLaborDataSyncState
            ]
        }),
    ],
    declarations: [ BusinessUnitLaborDataSyncComponent ]
})
export class BusinessUnitLaborDataSyncModule {};