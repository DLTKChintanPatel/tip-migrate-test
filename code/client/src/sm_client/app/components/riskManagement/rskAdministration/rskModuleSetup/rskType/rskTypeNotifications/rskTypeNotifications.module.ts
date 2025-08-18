import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RskTypeEscalationModule } from "./rskTypeEscalation/rskTypeEscalation.module";
import { RskTypeNotificationModule } from "./rskTypeNotification/rskTypeNotification.module";
import { RskTypeNotificationsComponent } from "./rskTypeNotifications.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { rskTypeNotificationsState } from ...;

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RskTypeNotificationModule,
    RskTypeEscalationModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ RskTypeNotificationsComponent ],
})
class RskTypeNotificationsModule { }

export { RskTypeNotificationsModule };
