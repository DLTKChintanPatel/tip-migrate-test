import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { RskTypeEscalationModule } from "./rskTypeEscalation/rskTypeEscalation.module";
import { RskTypeNotificationModule } from "./rskTypeNotification/rskTypeNotification.module";
import { RskTypeNotificationsComponent } from "./rskTypeNotifications.component";
import { rskTypeNotificationsState } from "./rskTypeNotifications.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RskTypeNotificationModule,
    RskTypeEscalationModule,
    UIRouterModule.forChild({
      states: [ rskTypeNotificationsState ],
    }),
  ],
  declarations: [ RskTypeNotificationsComponent ],
})
class RskTypeNotificationsModule { }

export { RskTypeNotificationsModule };
