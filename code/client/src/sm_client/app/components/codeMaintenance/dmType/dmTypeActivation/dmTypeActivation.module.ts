import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { NotificationTemplateFindFormModule } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { DmTypeActivation }  from './dmTypeActivation.component';
import { dmTypeActivationState } from './dmTypeActivation.state';
import { BrowserModule } from "@angular/platform-browser";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    NotificationTemplateFindFormModule,
    ReassigneeFindFormModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        dmTypeActivationState
      ]
    })
  ],
  declarations: [ DmTypeActivation ],
  entryComponents: []
})
class DmTypeActivationModule { }

export { DmTypeActivationModule };
