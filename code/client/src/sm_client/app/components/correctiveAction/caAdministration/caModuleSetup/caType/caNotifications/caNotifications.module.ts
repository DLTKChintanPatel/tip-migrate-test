import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaTypeNotifications } from "./caNotifications.component";
import { CaNotificationModule } from "./notification/notification.module";
// TODO: Missing module - CaEscalationModule not exported from component
// import { CaEscalationModule } from './caNotifications.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CaNotificationModule
        // TODO: CaEscalationModule commented out - module not found
        ,
        CaTypeNotifications
    ],
})
export class CaTypeNotificationsModule { }
