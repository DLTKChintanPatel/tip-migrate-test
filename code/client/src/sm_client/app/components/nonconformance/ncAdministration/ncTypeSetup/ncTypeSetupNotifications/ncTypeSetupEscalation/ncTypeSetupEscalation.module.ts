import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupEscalation }  from './ncTypeSetupEscalation.component';
import { ncTypeSetupEscalationState } from './ncTypeSetupEscalation.state';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NotificationTemplateFindFormModule } from '../../../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupEscalationState
      ]
    }),
    NotificationTemplateFindFormModule
  ],
  declarations: [ NcTypeSetupEscalation ],
  
})
class NcTypeSetupEscalationModule { }

export { NcTypeSetupEscalationModule };
