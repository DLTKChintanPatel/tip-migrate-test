import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { NcTypeSetupNotifications }  from './ncTypeSetupNotifications.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        NcTypeSetupNotifications
    ],
})
class NcTypeSetupNotificationsModule { }

export { NcTypeSetupNotificationsModule };
