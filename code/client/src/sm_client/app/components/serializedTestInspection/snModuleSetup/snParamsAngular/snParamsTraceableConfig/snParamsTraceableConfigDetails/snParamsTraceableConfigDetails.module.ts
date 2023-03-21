import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { NotificationTemplateFindFormModule } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { SnParamsActivation }  from './snParamsActivation.component';
import { snParamsActivationState } from './snParamsActivation.state';
import { BrowserModule } from "@angular/platform-browser";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    NotificationTemplateFindFormModule,
    TipAttributeDirectivesModule,
    OperationFindFormModule,
    UIRouterModule.forChild({
      states: [
        snParamsActivationState
      ]
    })
  ],
  declarations: [ SnParamsActivation ],
  entryComponents: []
})
class SnParamsActivationModule { }

export { SnParamsActivationModule };
