import { Ng2StateDeclaration } from "@uirouter/angular";
import { AgentLogComponent } from "./agentLog.component";

export const agentLogState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling.agentlog',
    url: '/agentlog',
    component: AgentLogComponent,
}

