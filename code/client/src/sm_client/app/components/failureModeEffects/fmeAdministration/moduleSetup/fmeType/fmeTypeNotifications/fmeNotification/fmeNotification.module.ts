import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeNotificationState } from "./fmeNotification.state";
import { FmeNotificationComponent } from "./fmeNotification.component";
import { CommonModule } from "@angular/common";
import { NotificationTemplateFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
		TipTrimSpaceModule,
        NotificationTemplateFindFormModule,
        UIRouterModule.forChild({
            states: [
                fmeNotificationState
            ]
        }),
    ],
    declarations: [FmeNotificationComponent],
})
class FmeNotificationModule {};
export { FmeNotificationModule };