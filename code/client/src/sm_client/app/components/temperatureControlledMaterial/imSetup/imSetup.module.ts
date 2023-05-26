import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {ImSetup} from './imSetup.component';
import {imSetupState} from './imSetup.state';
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
        UIRouterModule.forChild({
            states: [
                imSetupState
            ]
        }),
        ActivationModule,
        CommentsModule,
        RevisionHistoryModule,
        ValidationModule,
        GenericCodeMaintenanceTabsModule,
        DownloadModuleTypeSettingsModule,
    ],
    declarations: [ImSetup],
    entryComponents: []
})
class ImSetupModule {
}

export {ImSetupModule};
