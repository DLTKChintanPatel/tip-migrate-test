import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SnParams }  from './snParams.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SnparamsvalidationModule } from "./snParamsValidation/snParamsValidation.module";
import { SnParamsTraceableConfigModule } from "./snParamsTraceableConfig/snParamsTraceableConfig.module";
import { SnparamshistlistModule } from "./snParamsHistList/snParamsHistList.module";
import { SnparamscodeusageModule } from "./snParamsCodeUsage/snParamsCodeUsage.module";
import { SnparamsdeviceapprModule } from "./snParamsDeviceAppr/snParamsDeviceAppr.module";
import { SnparamstestinspectionModule } from "./snParamsTestInspection/snParamsTestInspection.module";
import { SnparamsoperationroutesModule } from "./snParamsOperationRoutes/snParamsOperationRoutes.module";
import { SnparamscommentsModule } from "./snParamsComments/snParamsComments.module";
import { UiConfigurationModule } from "./snParamsUiConfig/uiConfiguration.module";
import { DownloadModuleTypeSettingsModule } from '../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SnparamshistlistModule,
        SnparamsvalidationModule,
        SnparamscodeusageModule,
        SnParamsTraceableConfigModule,
        SnparamsdeviceapprModule,
        SnparamstestinspectionModule,
        SnparamsoperationroutesModule,
        SnparamscommentsModule,
        UiConfigurationModule,
        DownloadModuleTypeSettingsModule,
        SnParams
    ],
})
class SnParamsModule { }

export { SnParamsModule };
