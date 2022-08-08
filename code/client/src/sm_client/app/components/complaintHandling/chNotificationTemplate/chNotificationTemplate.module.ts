import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from '../../codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module'
import { ChNotificationTemplate } from "./chNotificationTemplate.component";
import { chNotificationTemplateState } from "./chNotificationTemplate.state";

@NgModule({
  imports: [
    BrowserModule,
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