import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SnParams }  from './snParams.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SnParamsValidationModule } from "./snParamsValidation/snParamsValidation.module";
import { SnParamsTraceableConfigModule } from "./snParamsTraceableConfig/snParamsTraceableConfig.module";
import { SnParamsHistListModule } from "./snParamsHistList/snParamsHistList.module";
import { SnParamsCodeUsageModule } from "./snParamsCodeUsage/snParamsCodeUsage.module";
import { SnParamsDeviceApprModule } from "./snParamsDeviceAppr/snParamsDeviceAppr.module";
import { SnParamsTestInspectionModule } from "./snParamsTestInspection/snParamsTestInspection.module";
import { SnParamsOperationRoutesModule } from "./snParamsOperationRoutes/snParamsOperationRoutes.module";
import { SnParamsCommentsModule } from "./snParamsComments/snParamsComments.module";
import { UiConfigurationModule } from "./snParamsUiConfig/uiConfiguration.module";
import { DownloadModuleTypeSettingsModule } from '../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SnParamsHistListModule,
        SnParamsValidationModule,
        SnParamsCodeUsageModule,
        SnParamsTraceableConfigModule,
        SnParamsDeviceApprModule,
        SnParamsTestInspectionModule,
        SnParamsOperationRoutesModule,
        SnParamsCommentsModule,
        UiConfigurationModule,
        DownloadModuleTypeSettingsModule,
        SnParams
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class SnParamsModule { }

export { SnParamsModule };
