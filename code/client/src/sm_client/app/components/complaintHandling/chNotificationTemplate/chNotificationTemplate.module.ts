import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from '../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module';
import { ChNotificationTemplate } from "./chNotificationTemplate.component";
import { chNotificationTemplateState } from "./chNotificationTemplate.state";

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        chNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ ChNotificationTemplate],
  entryComponents: []
})
class ChNotificationTemplateModule { }

export { ChNotificationTemplateModule };