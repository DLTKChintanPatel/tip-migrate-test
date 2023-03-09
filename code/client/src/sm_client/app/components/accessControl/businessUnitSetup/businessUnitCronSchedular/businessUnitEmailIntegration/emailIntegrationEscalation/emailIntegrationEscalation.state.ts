

import { Ng2StateDeclaration } from "@uirouter/angular";
import { EmailIntegrationEscalationComponent } from "./emailIntegrationEscalation.component";

export const emailIntegrationEscalationState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation',
    url: '/emailintegrationescalation',
    component: EmailIntegrationEscalationComponent,
    abstract: true
}