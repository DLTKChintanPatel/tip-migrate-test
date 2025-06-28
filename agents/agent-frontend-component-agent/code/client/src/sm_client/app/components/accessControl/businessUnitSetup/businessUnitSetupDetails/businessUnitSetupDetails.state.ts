import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitSetupDetailsComponent } from "./businessUnitSetupDetails.component";

export const businessUnitSetupDetailsState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitsetupdetails',
    url: '/businessunitsetupdetails',
    component: BusinessUnitSetupDetailsComponent,
}