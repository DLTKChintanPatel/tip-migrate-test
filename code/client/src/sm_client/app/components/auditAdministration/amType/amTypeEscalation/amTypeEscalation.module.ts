import { NotificationTemplateFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';
import { RouterModule } from '@angular/router';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        TipTrimSpaceModule,
        NotificationTemplateFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./amTypeEscalation.component').then(m => m., )
  }
]),
        AmTypeEscalationComponent
    ],
})
class AmTypeEscalationModule {};

export { AmTypeEscalationModule };