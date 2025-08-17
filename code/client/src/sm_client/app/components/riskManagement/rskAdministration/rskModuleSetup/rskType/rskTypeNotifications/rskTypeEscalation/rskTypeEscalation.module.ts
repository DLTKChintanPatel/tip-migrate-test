import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NotificationTemplateFindFormModule } from "../../../../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { RskTypeEscalationComponent } from "./rskTypeEscalation.component";
import { rskTypeEscalationState } from "./rskTypeEscalation.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    NotificationTemplateFindFormModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [ rskTypeEscalationState ],
    }),
  ],
  declarations: [ RskTypeEscalationComponent ],
})
class RskTypeEscalationModule { }

export { RskTypeEscalationModule };
