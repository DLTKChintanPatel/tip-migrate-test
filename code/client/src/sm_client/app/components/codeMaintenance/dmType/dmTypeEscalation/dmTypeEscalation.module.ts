import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { NotificationTemplateFindFormModule } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { DmTypeEscalation } from "./dmTypeEscalation.component";
import { dmTypeEscalationState } from "./dmTypeEscalation.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      NotificationTemplateFindFormModule,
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