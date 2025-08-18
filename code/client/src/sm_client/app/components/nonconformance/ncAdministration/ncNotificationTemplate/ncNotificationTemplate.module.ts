import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericNotificationTemplateModule } from "../../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
import { NcNotificationTemplate } from "./ncNotificationTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { ncNotificationTemplateState } from ...;

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule  
  ],
  declarations: [ NcNotificationTemplate],
  
})
class NcNotificationTemplateModule { }

export { NcNotificationTemplateModule };