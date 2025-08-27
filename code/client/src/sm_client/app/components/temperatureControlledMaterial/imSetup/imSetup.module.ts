import {CommonModule} from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {revisionHistoryState} from "./revisionHistory.state";
import { RouterModule } from "@angular/router";
import { ActivationModule } from "./activation/activation.module";
import { CommentsModule } from "./comments/comments.module";
import { RevisionHistoryModule } from "./revisionHistory/revisionHistory.module";
import { ValidationModule } from "./validation/validation.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { DownloadModuleTypeSettingsModule } from "../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import {ImSetup} from './imSetup.component';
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
        ImSetup
    ],
})
class ImSetupModule {
}

export {ImSetupModule};
