import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { BusinessUnitEmailIntegrationComponent } from "./businessUnitEmailIntegration.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { EmailIntegrationEscalationModule } from "./emailIntegrationEscalation/emailIntegrationEscalation.module";
import { EmailIntegrationEventViewerModule } from "./emailIntegrationEventViewer/emailIntegrationEventViewer.module";
import { EmailIntegrationSmtpConfigurationModule } from './emailIntegrationSmtpConfiguration/emailIntegrationSmtpConfiguration.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        EmailIntegrationEscalationModule,
        EmailIntegrationEventViewerModule,
        EmailIntegrationSmtpConfigurationModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
        // BusinessUnitEmailIntegrationComponent removed - standalone components don't need wrapper modules
    ],
})
export class BusinessUnitEmailIntegrationModule {};