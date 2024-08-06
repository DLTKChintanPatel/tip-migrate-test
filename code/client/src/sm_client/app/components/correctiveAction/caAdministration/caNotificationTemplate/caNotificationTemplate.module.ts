import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CaNotificationTemplate } from "./caNotificationTemplate.component";
import { caNotificationTemplateState } from "./caNotificationTemplate.state";
import { GenericNotificationTemplateModule } from '../../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module'

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        caNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ CaNotificationTemplate],
  
})
class CaNotificationTemplateModule { }

export { CaNotificationTemplateModule };