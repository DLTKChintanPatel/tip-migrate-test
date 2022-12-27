import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupNotifications }  from './ncTypeSetupNotifications.component';
import { ncTypeSetupNotificationsState } from './ncTypeSetupNotifications.state';
import { NcTypeSetupNotificationModule } from "./ncTypeSetupNotification/ncTypeSetupNotification.module";
import { NcTypeSetupEscalationModule } from "./ncTypeSetupEscalation/ncTypeSetupEscalation.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupNotificationsState
      ]
    }),
    NcTypeSetupNotificationModule,
    NcTypeSetupEscalationModule,
  ],
  declarations: [ NcTypeSetupNotifications ],
  entryComponents: []
})
class NcTypeSetupNotificationsModule { }

export { NcTypeSetupNotificationsModule };
