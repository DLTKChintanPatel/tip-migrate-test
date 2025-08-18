import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GenericNotificationTemplateModule } from "../../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
import { SnNotificationTemplate } from "./snNotificationTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { snNotificationTemplateState } from ...;

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule  
  ],
  declarations: [ SnNotificationTemplate],
  
})
class SnNotificationTemplateModule { }

