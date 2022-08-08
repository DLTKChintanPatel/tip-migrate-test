import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CaNotificationTemplate } from "./caNotificationTemplate.component";
import { caNotificationTemplateState } from "./caNotificationTemplate.state";
import { GenericNotificationTemplateModule } from '../../../codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module'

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
  entryComponents: []
})
class CaNotificationTemplateModule { }

export { CaNotificationTemplateModule };