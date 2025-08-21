import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { RskNotificationTemplateComponent } from "./rskNotificationTemplate.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericNotificationTemplateModule } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
// MIGRATION: Replacing UI-Router with Angular Router
@NgModule({
    imports: [
        GenericNotificationTemplateModule
        // MIGRATION: Angular Router will be configured separately
    ],
    declarations: [RskNotificationTemplateComponent]
})
export class RskNotificationTemplateModule {}
