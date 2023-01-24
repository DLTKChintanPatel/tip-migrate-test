import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { CmTypeEscalationModule } from "./cmTypeEscalation/cmTypeEscalation.module";
import { CmTypeNotificationModule } from "./cmTypeNotification/cmTypeNotification.module";
import { CmTypeNotificationsComponent } from "./cmTypeNotifications.component";
import { cmTypeNotificationsState } from "./cmTypeNotifications.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    CmTypeNotificationModule,
    CmTypeEscalationModule,
    UIRouterModule.forChild({
      states: [
        cmTypeNotificationsState
      ]
    }),
  ],
  declarations: [ CmTypeNotificationsComponent ],
})
class CmTypeNotificationsModule { }

export { CmTypeNotificationsModule };
