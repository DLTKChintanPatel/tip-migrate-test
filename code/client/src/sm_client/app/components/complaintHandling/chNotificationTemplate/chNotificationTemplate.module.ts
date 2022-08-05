import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from '../../codeMaintenance/genericNotificationTemplate1/genenricNotificationTemplate.module'
import { ChNotificationTemplate } from "./chNotificationTemplate.component";
import { chNotificationTemplateState } from "./chNotificationTemplate.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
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