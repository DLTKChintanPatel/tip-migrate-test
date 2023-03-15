import { Ng2StateDeclaration } from "@uirouter/angular";
import { MaintainenceComponent } from "./maintainence.component";

export const maintainenceState : Ng2StateDeclaration = {
    name: 'app.configurationinterface.maintainence',
    url: '/maintainence',
    component: MaintainenceComponent,
    params:   {
        "listData":        null,
        "agentData":       null,
        "currentBuRecord": null
    },
}

