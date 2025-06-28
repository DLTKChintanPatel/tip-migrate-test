import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChIntegrationComponent } from "./chIntegration.component";

export const chIntegrationState: Ng2StateDeclaration = {
    name: 'app.chtype.chintegration',
    url: '/chintegration',
    component: ChIntegrationComponent
}