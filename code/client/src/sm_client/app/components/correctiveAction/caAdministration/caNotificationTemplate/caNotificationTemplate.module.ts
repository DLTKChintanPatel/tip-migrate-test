import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CaNotificationTemplate } from "./caNotificationTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { caNotificationTemplateState } from ...;
import { GenericNotificationTemplateModule } from '../../../codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module'

@NgModule({
  imports: [
    GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule  
  ],
  declarations: [ CaNotificationTemplate],
  
})
class CaNotificationTemplateModule { }

export { CaNotificationTemplateModule };