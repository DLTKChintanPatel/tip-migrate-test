import { Ng2StateDeclaration } from "@uirouter/angular";
import { EmailIntegrationEventViewerComponent } from "./emailIntegrationEventViewer.component";

export const emailIntegrationEventViewerState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationeventviewer',
    url: '/emailintegrationeventviewer',
    component: EmailIntegrationEventViewerComponent,
}