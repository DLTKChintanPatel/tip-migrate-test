import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitAutomationInterfaceComponent } from "./businessUnitAutomationInterface.component";

export const businessUnitAutomationInterfaceState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitautomationinterface',
    url: '/businessunitautomationinterface',
    component: BusinessUnitAutomationInterfaceComponent,
}