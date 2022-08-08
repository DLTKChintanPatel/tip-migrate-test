import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "../../codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module";
import { DmNotificationTemplate } from "./dmNotificationTemplate.component";
import { dmNotificationTemplateState } from "./dmNotificationTemplate.state";

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        dmNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ DmNotificationTemplate],
  entryComponents: []
})
class DmNotificationTemplateModule { }

export { DmNotificationTemplateModule };