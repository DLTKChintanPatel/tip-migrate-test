import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {revisionHistoryState} from "./revisionHistory.state";
import { RouterModule } from "@angular/router";import {ImSetup} from './imSetup.component';
// MIGRATION: UI-Router state disabled during Angular Router migration
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {revisionHistoryState} from "./revisionHistory.state";
import {
    GenericCodeMaintenanceTabsModule
} from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import {FormsModule} from "@angular/forms";
import {ActivationModule} from "./activation/activation.module";
import {CommentsModule} from "./comments/comments.module";
import {RevisionHistoryModule} from "./revisionHistory/revisionHistory.module";
import {ValidationModule} from "./validation/validation.module";
import {
    GenericCodeMaintenanceHeaderButtonRowModule
} from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { DownloadModuleTypeSettingsModule } from "../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ActivationModule,
        CommentsModule,
        RevisionHistoryModule,
        ValidationModule,
        GenericCodeMaintenanceTabsModule,
        DownloadModuleTypeSettingsModule,
    ],
    declarations: [ImSetup],
    
})
class ImSetupModule {
}

export {ImSetupModule};
