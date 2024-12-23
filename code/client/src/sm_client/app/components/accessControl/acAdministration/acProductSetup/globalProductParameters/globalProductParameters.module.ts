import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {globalProductParametersState} from "./globalProductParameters.state";
import {GlobalProductParametersComponent} from "./globalProductParameters.component";
import {
    GenericCodeMaintenanceTabsModule
} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import {
    GlobalProductParametersActivationModule
} from "./globalProductParametersActivation/globalProductParametersActivation.module";
import {
    GlobalProductParametersCommentModule
} from "./globalProductParametersComment/globalProductParametersComment.module";
import {
    GlobalProductParametersHistoryModule
} from "./globalProductParametersHistory/globalProductParametersHistory.module";
import {
    GlobalProductParametersCompanySetupModule
} from "./globalProductParametersCompanySetup/globalProductParametersCompanySetup.module";
import {
    GlobalProductParametersPasswordRequirementsModule
} from "./globalProductParametersPasswordRequirements/globalProductParametersPasswordRequirements.module";
import { DownloadModuleTypeSettingsModule } from "../../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import { GlobalProductParametersDmViewerListModule } from "./globalProductParametersDmViewerList/globalProductParametersDmViewerList.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GlobalProductParametersActivationModule,
        GlobalProductParametersCommentModule,
        GlobalProductParametersHistoryModule,
        GlobalProductParametersCompanySetupModule,
        GlobalProductParametersPasswordRequirementsModule,
        GlobalProductParametersDmViewerListModule,
        UIRouterModule.forChild({
            states: [
                globalProductParametersState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
        DownloadModuleTypeSettingsModule,
    ],
    declarations: [ GlobalProductParametersComponent ],
})
class GlobalProductParametersModule { }

export { GlobalProductParametersModule };