import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { SnParamsTraceableConfigDetails }  from './snParamsTraceableConfigDetails.component';
import { snParamsTraceableConfigDetailsState } from './snParamsTraceableConfigDetails.state';
import { BrowserModule } from "@angular/platform-browser";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";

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
        snParamsTraceableConfigDetailsState
      ]
    })
  ],
  declarations: [ SnParamsTraceableConfigDetails ],
  entryComponents: []
})
class SnParamsTraceableConfigDetailsModule { }

export { SnParamsTraceableConfigDetailsModule };
