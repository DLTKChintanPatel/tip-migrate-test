import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { CaTypeActivation } from "./activation.component";
import { caTypeActivationState } from "./activation.state";
import { ReassigneeFindFormModule } from "../../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { NotificationTemplateFindFormModule } from "../../../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { LoginIdFindFormModule } from "../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LoginIdFindFormModule,
    ReassigneeFindFormModule,
    NotificationTemplateFindFormModule,
    UIRouterModule.forChild({
      states: [
        caTypeActivationState
      ]
    }),
  ],
  declarations: [ CaTypeActivation ],
  entryComponents: []
})
class CaTypeActivationModule { }

export { CaTypeActivationModule };
