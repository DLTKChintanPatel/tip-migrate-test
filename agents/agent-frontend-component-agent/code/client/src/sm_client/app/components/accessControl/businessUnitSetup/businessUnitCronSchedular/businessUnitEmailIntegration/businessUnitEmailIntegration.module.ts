import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitEmailIntegrationComponent } from "./businessUnitEmailIntergration.component";
import { businessUnitEmailIntegrationState } from "./businessUnitEmailIntergration.state";
import { EmailIntegrationEscalationModule } from "./emailIntegrationEscalation/emailIntegrationEscalation.module";
import { EmailIntegrationEventViewerModule } from "./emailIntegrationEventViewer/emailIntegrationEventViewer.module";
import { EmailIntegrationSmtpConfigurationModule } from "./emailntegrationSmtpConfiguration/emailntegrationSmtpConfiguration.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        EmailIntegrationEscalationModule,
        EmailIntegrationEventViewerModule,
        EmailIntegrationSmtpConfigurationModule,
        UIRouterModule.forChild({
            states: [
                businessUnitEmailIntegrationState
            ]
        }),
    ],
    declarations: [ BusinessUnitEmailIntegrationComponent ]
})
export class BusinessUnitEmailIntegrationModule {};