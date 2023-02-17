import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitSetupComponent } from "./businessUnitSetup.component";

export const businessUnitSetupState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup',
    url: '/businessunitsetup',
    component: BusinessUnitSetupComponent,
    abstract: true
}