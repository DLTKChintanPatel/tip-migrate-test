import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import {globalProductParametersState} from "./globalProductParameters.state";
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GenericCodeMaintenanceTabsModule,
        DownloadModuleTypeSettingsModule,
    ],
    declarations: [ GlobalProductParametersComponent ],
})
class GlobalProductParametersModule { }

export { GlobalProductParametersModule };