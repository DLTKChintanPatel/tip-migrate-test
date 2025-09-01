import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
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
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./businessUnitEmailIntegration.component').then(m => m.EmailIntegrationEscalationModule)
  }
])
        // BusinessUnitEmailIntegrationComponent removed - standalone components don't need wrapper modules
    ],
})
export class BusinessUnitEmailIntegrationModule {};