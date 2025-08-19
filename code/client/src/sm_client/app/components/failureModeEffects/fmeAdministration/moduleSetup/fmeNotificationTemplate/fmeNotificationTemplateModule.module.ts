import { NgModule } from "@angular/core";
import { GenericNotificationTemplateModule } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeNotificationTemplateState } from ...;
import { FmeNotificationTemplateComponent } from "./fmeNotificationTemplate.component";

@NgModule({
    imports: [
        GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ FmeNotificationTemplateComponent ],
})
export class FmeNotificationTemplateModule { }