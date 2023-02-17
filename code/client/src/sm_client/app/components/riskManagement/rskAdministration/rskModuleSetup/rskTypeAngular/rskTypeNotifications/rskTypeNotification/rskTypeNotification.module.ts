import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { RskTypeNotificationComponent } from "./rskTypeNotification.component";
import { rskTypeNotificationState } from "./rskTypeNotification.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NotificationTemplateFindFormModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [ rskTypeNotificationState ],
    }),
  ],
  declarations: [ RskTypeNotificationComponent ],
})
class RskTypeNotificationModule { }

export { RskTypeNotificationModule };
