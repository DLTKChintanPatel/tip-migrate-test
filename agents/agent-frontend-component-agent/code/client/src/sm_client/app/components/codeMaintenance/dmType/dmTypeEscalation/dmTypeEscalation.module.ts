import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { NotificationTemplateFindFormModule } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { DmTypeEscalation } from "./dmTypeEscalation.component";
import { dmTypeEscalationState } from "./dmTypeEscalation.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      NotificationTemplateFindFormModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            dmTypeEscalationState
        ]
      })
    ],
    declarations: [ DmTypeEscalation ],
  })
  class DmTypeEscalationModule { }
  
  export { DmTypeEscalationModule };