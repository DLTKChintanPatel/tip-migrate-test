import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { EmailIntegrationEscalationComponent } from "./emailIntegrationEscalation.component";
import { emailIntegrationEscalationState } from "./emailIntegrationEscalation.state";
import { ScheduleModule } from "./schedule/schedule.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AgentLogModule,
        ScheduleModule,
        UIRouterModule.forChild({
            states: [
                emailIntegrationEscalationState
            ]
        }),
    ],
    declarations: [ EmailIntegrationEscalationComponent ]
})

export class EmailIntegrationEscalationModule {};