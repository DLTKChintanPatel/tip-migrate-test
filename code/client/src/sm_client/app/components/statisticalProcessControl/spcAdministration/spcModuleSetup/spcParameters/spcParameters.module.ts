import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {SpcParameters} from './spcParameters.component';
import {spcParametersState} from './spcParameters.state';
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
        UIRouterModule.forChild({
            states: [
                spcParametersState
            ]
        }),
        SpcParametersControlModule,
        SpcParametersCommentsModule,
        SpcParametersRevisionHistoryModule,
        SpcParametersGeneralModule,
        GenericCodeMaintenanceTabsModule,
        DownloadModuleTypeSettingsModule,
    ],
    declarations: [SpcParameters],
    entryComponents: []
})
class SpcParametersModule {
}

export {SpcParametersModule};
