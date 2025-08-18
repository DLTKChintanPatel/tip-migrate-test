import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericNotificationTemplateModule } from "../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
import { DmNotificationTemplate } from "./dmNotificationTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { dmNotificationTemplateState } from ...;

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule  
  ],
  declarations: [ DmNotificationTemplate],
  
})
class DmNotificationTemplateModule { }

export { DmNotificationTemplateModule };