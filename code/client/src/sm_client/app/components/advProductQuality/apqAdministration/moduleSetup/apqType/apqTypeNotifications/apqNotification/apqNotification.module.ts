import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { apqNotificationState } from './apqNotification.state';
import { ApqNotification } from './apqNotification.component';
import { TipAttributeDirectivesModule } from '../../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NotificationTemplateFindFormModule } from "../../../../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    NotificationTemplateFindFormModule,
    UIRouterModule.forChild({
      states: [
        apqNotificationState
      ]
    }),
  ],
  declarations: [ApqNotification]
})
class ApqNotificationModule { }

export { ApqNotificationModule };
