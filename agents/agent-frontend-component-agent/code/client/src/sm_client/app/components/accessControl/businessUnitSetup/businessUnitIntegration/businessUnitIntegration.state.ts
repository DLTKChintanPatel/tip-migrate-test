import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitIntegrationComponent } from "./businessUnitIntegration.component";

export const businessUnitIntegrationState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitintegration',
    url: '/businessunitintegration',
    component: BusinessUnitIntegrationComponent,
}