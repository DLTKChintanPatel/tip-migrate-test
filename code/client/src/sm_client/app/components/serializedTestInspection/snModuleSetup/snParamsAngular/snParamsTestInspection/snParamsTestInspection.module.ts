import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { NotificationTemplateFindFormModule } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { SnParamsEscalation } from "./snParamsEscalation.component";
import { snParamsEscalationState } from "./snParamsEscalation.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      NotificationTemplateFindFormModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            snParamsEscalationState
        ]
      })
    ],
    declarations: [ SnParamsEscalation ],
  })
  class SnParamsEscalationModule { }
  
  export { SnParamsEscalationModule };