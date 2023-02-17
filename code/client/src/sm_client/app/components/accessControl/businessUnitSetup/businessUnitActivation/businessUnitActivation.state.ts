import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitActivationComponent } from "./businessUnitActivation.component";

export const businessUnitActivationState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitactivation',
    url: '/businessunitactivation',
    component: BusinessUnitActivationComponent,
}