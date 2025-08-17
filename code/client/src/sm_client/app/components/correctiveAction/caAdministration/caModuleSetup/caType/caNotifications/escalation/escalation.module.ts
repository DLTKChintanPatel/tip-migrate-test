import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from "../../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NotificationTemplateFindFormModule } from "../../../../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { caEscalationState } from "./escalation.state";
import { CaEscalation } from "./escalation.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    NotificationTemplateFindFormModule,
    UIRouterModule.forChild({
      states: [
        caEscalationState
      ]
    }),
  ],
  declarations: [CaEscalation]
})
class CaEscalationModule { }

export { CaEscalationModule };
