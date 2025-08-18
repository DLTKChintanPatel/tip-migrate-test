import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";import {SpcParameters} from './spcParameters.component';
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {spcParametersState} from './spcParameters.state';
import {FormsModule} from "@angular/forms";
import {SpcParametersControlModule} from "./spcParametersControl/spcParametersControl.module";
import {SpcParametersCommentsModule} from "./spcParametersComments/spcParametersComments.module";
import {SpcParametersRevisionHistoryModule} from "./spcParametersRevisionHistory/spcParametersRevisionHistory.module";
import {SpcParametersGeneralModule} from "./spcParametersGeneral/spcParametersGeneral.module";
import {
    GenericCodeMaintenanceTabsModule
} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SpcParametersControlModule,
        SpcParametersCommentsModule,
        SpcParametersRevisionHistoryModule,
        SpcParametersGeneralModule,
        GenericCodeMaintenanceTabsModule,
        DownloadModuleTypeSettingsModule,
    ],
    declarations: [SpcParameters],
    
})
class SpcParametersModule {
}

export {SpcParametersModule};
