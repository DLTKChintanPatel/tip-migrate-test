import { Ng2StateDeclaration } from "@uirouter/angular";
import { OptionsComponent } from "./options.component";

export const optionsState : Ng2StateDeclaration = {
    name: 'app.configurationinterface.options',
    url: '/options',
    component: OptionsComponent,
    params:   {
        "listData":        null,
        "agentData":       null,
        "currentBuRecord": null
    },
}

