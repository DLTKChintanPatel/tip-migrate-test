import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { IpGlobalParams } from "./ipGlobalParams.component";
import { ipGlobalParamsState } from "./ipGlobalParams.state";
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
       UIRouterModule.forChild({
        states: [
            ipGlobalParamsState    
        ]
    })
    ],
    declarations: [IpGlobalParams]
   
})
class IpGlobalParamsModule {};

export { IpGlobalParamsModule };