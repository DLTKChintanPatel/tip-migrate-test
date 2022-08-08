import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "../../../codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module";
import { NcNotificationTemplate } from "./ncNotificationTemplate.component";
import { ncNotificationTemplateState } from "./ncNotificationTemplate.state";

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        ncNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ NcNotificationTemplate],
  entryComponents: []
})
class NcNotificationTemplateModule { }

export { NcNotificationTemplateModule };