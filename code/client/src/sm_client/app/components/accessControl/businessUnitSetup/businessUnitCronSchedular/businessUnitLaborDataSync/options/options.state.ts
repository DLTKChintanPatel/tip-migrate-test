import { Ng2StateDeclaration } from "@uirouter/angular";
import { OptionsComponent } from "./options.component";

export const optionsState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.options',
    url: '/options',
    component: OptionsComponent,
}

