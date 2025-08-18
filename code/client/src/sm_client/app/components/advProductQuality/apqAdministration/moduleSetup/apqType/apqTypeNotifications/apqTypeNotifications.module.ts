import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

// MIGRATION: State files will be converted to Angular Router routes
// import { apqTypeNotificationsState } from ...;
import { ApqTypeNotifications } from './apqTypeNotifications.component';
import { ApqNotificationModule } from "./apqNotification/apqNotification.module";
import { ApqEscalationModule } from './apqEscalation/apqEscalation.module'

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    ApqNotificationModule,
    ApqEscalationModule
  ],
  declarations: [ApqTypeNotifications]
})
class ApqTypeNotificationsModule { }

export { ApqTypeNotificationsModule };
