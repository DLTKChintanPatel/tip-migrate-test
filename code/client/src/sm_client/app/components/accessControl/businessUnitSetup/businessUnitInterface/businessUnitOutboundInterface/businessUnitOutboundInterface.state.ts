import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitOutboundInterfaceComponent } from "./businessUnitOutboundInterface.component";

export const businessUnitOutboundInterfaceState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitoutboundinterface',
    url: '/businessunitoutboundinterface',
    component: BusinessUnitOutboundInterfaceComponent,
}