import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AgentLogModule } from "./agentLog/agentLog.module";
import { BusinessUnitAutoSamplingComponent } from "./businessUnitAutoSampling.component";
import { businessUnitAutoSamplingState } from "./businessUnitAutoSampling.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        AgentLogModule,
        UIRouterModule.forChild({
            states: [
                businessUnitAutoSamplingState
            ]
        }),
    ],
    declarations: [ BusinessUnitAutoSamplingComponent ]
})

export class BusienssUnitAutoSamplingModule {};