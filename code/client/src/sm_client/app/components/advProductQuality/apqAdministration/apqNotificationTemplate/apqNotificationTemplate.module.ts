import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "../../../codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module";
import { ApqNotificationTemplate } from "./apqNotificationTemplate.component";
import { apqNotificationTemplateState } from "./apqNotificationTemplate.state";

@NgModule({
  imports: [
    BrowserModule,
    GenericNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        apqNotificationTemplateState,
      ]
    }),
  
  ],
  declarations: [ ApqNotificationTemplate],
  entryComponents: []
})
class ApqNotificationTemplateModule { }

export { ApqNotificationTemplateModule };