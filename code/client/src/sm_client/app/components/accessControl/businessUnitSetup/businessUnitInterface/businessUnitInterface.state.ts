import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitInterfaceComponent } from "./businessUnitInterface.component";

export const businessUnitInterfaceState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitinterface',
    url: '/businessunitinterface',
    component: BusinessUnitInterfaceComponent,
    abstract: true
}