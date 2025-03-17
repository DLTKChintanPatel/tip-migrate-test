import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { NotificationTemplateFindFormModule } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { GtTypeActivation }  from './gtTypeActivation.component';
import { gtTypeActivationState } from './gtTypeActivation.state';
import { BrowserModule } from "@angular/platform-browser";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    NotificationTemplateFindFormModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        gtTypeActivationState
      ]
    })
  ],
  declarations: [ GtTypeActivation ],
  
})
class GtTypeActivationModule { }

export { GtTypeActivationModule };
