import { Ng2StateDeclaration } from "@uirouter/angular";
import { AgentLogComponent } from "./agentLog.component";

export const agentLogState : Ng2StateDeclaration = {
    name: 'app.configurationinterface.agentlog',
    url: '/agentlog',
    component: AgentLogComponent,
    // params:   {
    //     "listData":        null,
    //     "agentData":       null,
    //     "currentBuRecord": null
    // },
}

