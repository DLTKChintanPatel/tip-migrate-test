import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { BusinessUnitEmailIntegrationComponent } from "./businessUnitEmailIntergration.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { businessUnitEmailIntegrationState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ BusinessUnitEmailIntegrationComponent ]
})
export class BusinessUnitEmailIntegrationModule {};