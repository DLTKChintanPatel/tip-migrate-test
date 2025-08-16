import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { NotificationTemplateFindFormModule } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { GtTypeEscalation } from "./gtTypeEscalation.component";
import { gtTypeEscalationState } from "./gtTypeEscalation.state";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      NotificationTemplateFindFormModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            gtTypeEscalationState
        ]
      })
    ],
    declarations: [ GtTypeEscalation ],
  })
  class GtTypeEscalationModule { }
  
  export { GtTypeEscalationModule };