import { Ng2StateDeclaration } from "@uirouter/angular";
import { EmailIntegrationSmtpConfigurationComponent } from "./emailntegrationSmtpConfiguration.component";

export const emailIntegrationSmtpConfigurationState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationsmtpconfig',
    url: '/emailintegrationsmtpconfig',
    component: EmailIntegrationSmtpConfigurationComponent,
}