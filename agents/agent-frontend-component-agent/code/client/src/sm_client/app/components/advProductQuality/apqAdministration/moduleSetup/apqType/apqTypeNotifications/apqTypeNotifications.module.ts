import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { apqTypeNotificationsState } from './apqTypeNotifications.state';
import { ApqTypeNotifications } from './apqTypeNotifications.component';
import { ApqNotificationModule } from "./apqNotification/apqNotification.module";
import { ApqEscalationModule } from './apqEscalation/apqEscalation.module'

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        apqTypeNotificationsState
      ]
    }),
    ApqNotificationModule,
    ApqEscalationModule
  ],
  declarations: [ApqTypeNotifications]
})
class ApqTypeNotificationsModule { }

export { ApqTypeNotificationsModule };
