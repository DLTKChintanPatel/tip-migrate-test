import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcTypeSetupNotifications }  from './ncTypeSetupNotifications.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupNotificationsState } from ...;
import { NcTypeSetupNotificationModule } from "./ncTypeSetupNotification/ncTypeSetupNotification.module";
import { NcTypeSetupEscalationModule } from "./ncTypeSetupEscalation/ncTypeSetupEscalation.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NcTypeSetupNotificationModule,
    NcTypeSetupEscalationModule,
  ],
  declarations: [ NcTypeSetupNotifications ],
  
})
class NcTypeSetupNotificationsModule { }

export { NcTypeSetupNotificationsModule };
