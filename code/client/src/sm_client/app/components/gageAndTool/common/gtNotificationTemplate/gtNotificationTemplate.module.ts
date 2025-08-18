import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericNotificationTemplateModule } from "../../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
import { GtNotificationTemplate } from "./gtNotificationTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { gtNotificationTemplateState } from ...;

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule  
  ],
  declarations: [ GtNotificationTemplate],
  
})
class GtNotificationTemplateModule { }

export { GtNotificationTemplateModule };