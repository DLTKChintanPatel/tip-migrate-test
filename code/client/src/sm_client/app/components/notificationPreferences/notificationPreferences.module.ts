import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationPreferencesComponent } from './notificationPreferences.component';

@NgModule({
    declarations: [
        NotificationPreferencesComponent
    ],
    imports: [
        CommonModule,
        FormsModule
    ],
    exports: [
        NotificationPreferencesComponent
    ]
})
export class NotificationPreferencesModule { }