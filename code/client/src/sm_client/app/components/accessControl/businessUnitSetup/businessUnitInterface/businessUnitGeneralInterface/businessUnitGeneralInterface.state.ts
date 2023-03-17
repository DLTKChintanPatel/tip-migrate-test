import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitGeneralInterfaceComponent } from "./businessUnitGeneralInterface.component";

export const businessUnitGeneralInterfaceState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitgeneralinterface',
    url: '/businessunitgeneralinterface',
    component: BusinessUnitGeneralInterfaceComponent,
}