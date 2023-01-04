import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from '../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module';
import { AmNotificationTemplate } from "./amNotificationTemplate.component";
import { amNotificationTemplateState } from "./amNotificationTemplate.state";

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        amNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ AmNotificationTemplate],
  entryComponents: []
})
class AmNotificationTemplateModule { }

export { AmNotificationTemplateModule };