import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericNotificationTemplateModule } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
import { CmNotificationTemplate } from "./cmNotificationTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { cmNotificationTemplateState } from ...;

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule  
  ],
  declarations: [ CmNotificationTemplate],
  
})
class CmNotificationTemplateModule { }

export { CmNotificationTemplateModule };