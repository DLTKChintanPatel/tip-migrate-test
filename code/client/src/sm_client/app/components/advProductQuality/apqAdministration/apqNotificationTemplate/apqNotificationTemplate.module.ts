import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GenericNotificationTemplateModule } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
import { ApqNotificationTemplate } from "./apqNotificationTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ApqNotificationTemplate
    ],
})
class ApqNotificationTemplateModule { }

export { ApqNotificationTemplateModule };