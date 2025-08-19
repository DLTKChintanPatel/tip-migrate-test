import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { IpGlobalParams } from "./ipGlobalParams.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { ipGlobalParamsState } from ...;
import { IpGlobalParamsActivationModule } from "./ipGlobalParamsActivation/ipGlobalParamsActivation.module";
import { IpGlobalParamsAutoSamplingModule } from "./ipGlobalParamsAutoSampling/ipGlobalParamsAutoSampling.module";
import { IpGlobalParamsCommentsModule } from "./ipGlobalParamsComments/ipGlobalParamsComments.module";
import { IpGlobalParamsCriteriaModule } from "./ipGlobalParamsCriteria/ipGlobalParamsCriteria.module";
import { IpGlobalParamsDefaultModule } from "./ipGlobalParamsDefault/ipGlobalParamsDefault.module";
import { IpGlobalParamsHistoryModule } from "./ipGlobalParamsHistory/ipGlobalParamsHistory.module";
import { IpGlobalParamsValidationModule } from "./ipGlobalParamsValidation/ipGlobalParamsValidation.module";
import { DownloadModuleTypeSettingsModule } from "../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
       IpGlobalParamsActivationModule,
       IpGlobalParamsAutoSamplingModule,
       IpGlobalParamsHistoryModule,
       IpGlobalParamsCommentsModule,
       IpGlobalParamsCriteriaModule,
       IpGlobalParamsDefaultModule,
       IpGlobalParamsValidationModule,
       DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [IpGlobalParams]
   
})
class IpGlobalParamsModule {};

export { IpGlobalParamsModule };