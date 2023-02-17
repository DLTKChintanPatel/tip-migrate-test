import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeNotificationsState } from "./fmeTypeNotifications.state";
import { FmeTypeNotificationsComponent } from "./fmeTypeNotifications.component";
import { CommonModule } from "@angular/common";
import { FmeNotificationModule } from './fmeNotification/fmeNotification.module';
import { FmeEscalationModule } from './fmeEscalation/fmeEscalation.module';

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                fmeTypeNotificationsState
            ]
        }),
        FmeEscalationModule,
        FmeNotificationModule
    ],
    declarations: [FmeTypeNotificationsComponent],
})
class FmeTypeNotificationsModule {};
export { FmeTypeNotificationsModule };