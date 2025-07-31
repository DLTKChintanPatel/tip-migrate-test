import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { NotificationManagementComponent } from './notificationManagement.component';
import { RealtimeNotificationService } from '../../common/notification/realtime-notification.service';

@NgModule({
    declarations: [
        NotificationManagementComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        HttpClientModule
    ],
    providers: [
        RealtimeNotificationService
    ],
    exports: [
        NotificationManagementComponent
    ]
})
export class NotificationManagementModule { }