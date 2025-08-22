import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { GtTypeActivation }  from './gtTypeActivation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { BrowserModule } from "@angular/platform-browser";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        NotificationTemplateFindFormModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GtTypeActivation
    ],
})
class GtTypeActivationModule { }

export { GtTypeActivationModule };
