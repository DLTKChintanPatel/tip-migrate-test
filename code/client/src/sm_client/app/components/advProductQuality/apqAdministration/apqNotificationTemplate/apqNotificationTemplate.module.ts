import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "../../../codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module";
import { ApqNotificationTemplate } from "./apqNotificationTemplate.component";
import { apqNotificationTemplateState } from "./apqNotificationTemplate.state";

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        apqNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ ApqNotificationTemplate],
  entryComponents: []
})
class ApqNotificationTemplateModule { }

export { ApqNotificationTemplateModule };