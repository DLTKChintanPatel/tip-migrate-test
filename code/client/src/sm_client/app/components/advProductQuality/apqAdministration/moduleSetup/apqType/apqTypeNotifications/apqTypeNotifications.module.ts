import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ApqTypeNotifications } from './apqTypeNotifications.component';
import { ApqNotificationModule } from "./apqNotification/apqNotification.module";
import { ApqEscalationModule } from './apqEscalation/apqEscalation.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ApqNotificationModule,
        ApqEscalationModule,
        ApqTypeNotifications
    ],
})
class ApqTypeNotificationsModule { }

export { ApqTypeNotificationsModule };
