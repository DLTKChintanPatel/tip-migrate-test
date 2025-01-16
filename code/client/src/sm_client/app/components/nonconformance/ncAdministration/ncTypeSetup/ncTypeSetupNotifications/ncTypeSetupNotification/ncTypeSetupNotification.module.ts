import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupNotification }  from './ncTypeSetupNotification.component';
import { ncTypeSetupNotificationState } from './ncTypeSetupNotification.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupNotificationState
      ]
    }),
    NotificationTemplateFindFormModule,
  ],
  declarations: [ NcTypeSetupNotification ],
  
})
class NcTypeSetupNotificationModule { }

export { NcTypeSetupNotificationModule };
