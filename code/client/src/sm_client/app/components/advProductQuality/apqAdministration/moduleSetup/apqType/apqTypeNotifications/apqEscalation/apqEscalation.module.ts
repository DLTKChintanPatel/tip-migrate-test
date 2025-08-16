import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { apqEscalationState } from './apqEscalation.state';
import { ApqEscalation } from './apqEscalation.component';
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
        apqEscalationState
      ]
    }),
  ],
  declarations: [ApqEscalation]
})
class ApqEscalationModule { }

export { ApqEscalationModule };
