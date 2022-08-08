import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module";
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
  entryComponents: []
})
class CmNotificationTemplateModule { }

export { CmNotificationTemplateModule };