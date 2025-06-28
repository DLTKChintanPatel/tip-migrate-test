import { Ng2StateDeclaration } from "@uirouter/angular";
import { BusinessUnitEmailIntegrationComponent } from "./businessUnitEmailIntergration.component";

export const businessUnitEmailIntegrationState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration',
    url: '/businessunitemailintegration',
    component: BusinessUnitEmailIntegrationComponent,
    abstract: true
}