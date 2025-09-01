import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { IpGlobalParamsActivationModule } from "./ipGlobalParamsActivation/ipGlobalParamsActivation.module";
import { IpGlobalParamsAutoSamplingModule } from "./ipGlobalParamsAutoSampling/ipGlobalParamsAutoSampling.module";
import { IpGlobalParamsCommentsModule } from "./ipGlobalParamsComments/ipGlobalParamsComments.module";
import { IpGlobalParamsCriteriaModule } from "./ipGlobalParamsCriteria/ipGlobalParamsCriteria.module";
import { IpGlobalParamsDefaultModule } from "./ipGlobalParamsDefault/ipGlobalParamsDefault.module";
import { IpGlobalParamsHistoryModule } from "./ipGlobalParamsHistory/ipGlobalParamsHistory.module";
import { IpGlobalParamsValidationModule } from "./ipGlobalParamsValidation/ipGlobalParamsValidation.module";
import { DownloadModuleTypeSettingsModule } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module';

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
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./ipGlobalParams').then(m => m.IpGlobalParamsActivationModule),
    children: []
  }
]),
        IpGlobalParams
    ],
})
class IpGlobalParamsModule {};

export { IpGlobalParamsModule };