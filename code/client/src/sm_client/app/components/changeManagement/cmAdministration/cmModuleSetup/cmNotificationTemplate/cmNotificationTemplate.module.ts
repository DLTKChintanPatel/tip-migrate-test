import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "../../../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
import { CmNotificationTemplate } from "./cmNotificationTemplate.component";
import { cmNotificationTemplateState } from "./cmNotificationTemplate.state";

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        cmNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ CmNotificationTemplate],
  
})
class CmNotificationTemplateModule { }

export { CmNotificationTemplateModule };