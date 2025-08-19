import { NgModule } from "@angular/core";
import { RskNotificationTemplateComponent } from "./rskNotificationTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { rskNotificationTemplateState } from ...;
import { GenericNotificationTemplateModule } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

@NgModule({
    imports: [
        GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ RskNotificationTemplateComponent ],
})
