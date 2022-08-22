import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeNotificationsState } from "./caNotifications.state";
import { CaTypeNotifications } from "./caNotifications.component";
import { CaNotificationModule } from "./notification/notification.module";
import { CaEscalationModule } from "./escalation/escalation.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeNotificationsState
      ]
    }),
    CaNotificationModule,
    CaEscalationModule
  ],
  declarations: [ CaTypeNotifications ],
  entryComponents: []
})
class CaTypeNotificationsModule { }

export { CaTypeNotificationsModule };
