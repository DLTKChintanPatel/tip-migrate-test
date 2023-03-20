


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { AgentLogComponent } from "./agentLog.component";
import { agentLogState } from "./agentLog.state";





@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                agentLogState
            ]
        }),
    ],
    declarations: [ AgentLogComponent ]
})

export class AgentLogModule {};