import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "../../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
import { GtNotificationTemplate } from "./gtNotificationTemplate.component";
import { gtNotificationTemplateState } from "./gtNotificationTemplate.state";

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        gtNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ GtNotificationTemplate],
  entryComponents: []
})
class GtNotificationTemplateModule { }

export { GtNotificationTemplateModule };