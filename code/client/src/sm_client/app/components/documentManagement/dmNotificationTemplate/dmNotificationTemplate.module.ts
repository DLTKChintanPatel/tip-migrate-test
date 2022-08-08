import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "../../codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module";
import { DmNotificationTemplate } from "./dmNotificationTemplate.component";
import { dmNotificationTemplateState } from "./dmNotificationTemplate.state";

@NgModule({
  imports: [
    BrowserModule,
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