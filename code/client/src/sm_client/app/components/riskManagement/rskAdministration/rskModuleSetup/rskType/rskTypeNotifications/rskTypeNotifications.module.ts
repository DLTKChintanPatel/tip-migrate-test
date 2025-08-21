import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RskTypeEscalationModule } from "./rskTypeEscalation/rskTypeEscalation.module";
import { RskTypeNotificationModule } from "./rskTypeNotification/rskTypeNotification.module";
import { RskTypeNotificationsComponent } from "./rskTypeNotifications.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        RskTypeNotificationModule,
        RskTypeEscalationModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RskTypeNotificationsComponent
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class RskTypeNotificationsModule { }

export { RskTypeNotificationsModule };
