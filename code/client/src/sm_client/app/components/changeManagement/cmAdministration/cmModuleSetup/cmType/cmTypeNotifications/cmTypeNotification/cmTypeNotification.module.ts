import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NotificationTemplateFindFormModule } from "../../../../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { CmTypeNotificationComponent } from "./cmTypeNotification.component";
import { cmTypeNotificationState } from "./cmTypeNotification.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    NotificationTemplateFindFormModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [ cmTypeNotificationState ],
    }),
  ],
  declarations: [ CmTypeNotificationComponent ],
})
class CmTypeNotificationModule { }

export { CmTypeNotificationModule };
