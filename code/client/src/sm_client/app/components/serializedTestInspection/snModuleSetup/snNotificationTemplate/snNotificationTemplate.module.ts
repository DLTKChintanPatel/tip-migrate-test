import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "../../../codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module";
import { SnNotificationTemplate } from "./snNotificationTemplate.component";
import { snNotificationTemplateState } from "./snNotificationTemplate.state";

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        snNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ SnNotificationTemplate],
  entryComponents: []
})
class SnNotificationTemplateModule { }

export { SnNotificationTemplateModule };