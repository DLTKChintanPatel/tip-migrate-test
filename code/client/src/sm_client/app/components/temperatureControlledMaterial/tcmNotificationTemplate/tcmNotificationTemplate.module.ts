import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "../../codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module";
import { TcmNotificationTemplate } from "./tcmNotificationTemplate.component";
import { tcmNotificationTemplateState } from "./tcmNotificationTemplate.state";

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        tcmNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ TcmNotificationTemplate],
  entryComponents: []
})
class TcmNotificationTemplateModule { }

export { TcmNotificationTemplateModule };