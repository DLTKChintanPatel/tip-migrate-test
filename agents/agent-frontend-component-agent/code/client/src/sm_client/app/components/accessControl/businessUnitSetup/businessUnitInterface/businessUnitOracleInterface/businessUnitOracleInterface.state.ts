import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitOracleInterfaceComponent } from "./businessUnitOracleInterface.component";

export const businessUnitOracleInterfaceState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitinterface.businessunitoracleinterface',
    url: '/businessunitoracleinterface',
    component: BusinessUnitOracleInterfaceComponent,
}