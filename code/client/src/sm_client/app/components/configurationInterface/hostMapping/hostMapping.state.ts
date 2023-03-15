import { Ng2StateDeclaration } from "@uirouter/angular";
import { HostMappingComponent } from "./hostMapping.component";

export const hostMappingState : Ng2StateDeclaration = {
    name: 'app.configurationinterface.hostmapping',
    url: '/hostmapping ',
    component: HostMappingComponent,
    params:   {
        "listData":        null,
        "agentData":       null,
        "currentBuRecord": null
    },
}

