import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeTypeNotificationsState } from ...;
import { FmeTypeNotificationsComponent } from "./fmeTypeNotifications.component";
import { CommonModule } from "@angular/common";
import { FmeNotificationModule } from './fmeNotification/fmeNotification.module';
import { FmeEscalationModule } from './fmeEscalation/fmeEscalation.module';

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule        FmeEscalationModule,
        FmeNotificationModule
    ],
    declarations: [FmeTypeNotificationsComponent],
})
class FmeTypeNotificationsModule {};
export { FmeTypeNotificationsModule };