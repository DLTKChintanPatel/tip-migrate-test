import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { SnParams }  from './snParams.component';
import { snParamsState } from './snParams.state';
import { SnParamsValidationModule } from "./snParamsValidation/snParamsValidation.module";
import { SnParamsTraceableConfigModule } from "./snParamsTraceableConfig/snParamsTraceableConfig.module";
import { SnParamsHistListModule } from "./snParamsHistList/snParamsHistList.module";
import { SnParamsCodeUsageModule } from "./snParamsCodeUsage/snParamsCodeUsage.module";
import { SnParamsDeviceApprModule } from "./snParamsDeviceAppr/snParamsDeviceAppr.module";
import { SnParamsTestInspectionModule } from "./snParamsTestInspection/snParamsTestInspection.module";
import { SnParamsOperationRoutesModule } from "./snParamsOperationRoutes/snParamsOperationRoutes.module";
import { SnParamsCommentsModule } from "./snParamsComments/snParamsComments.module";
import { UiConfigurationModule } from "./snParamsUiConfig/uiConfiguration.module";
import { DownloadModuleTypeSettingsModule } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        snParamsState
      ]
    }),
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
  ],
  declarations: [ SnParams ],
  entryComponents: []
})
class SnParamsModule { }

export { SnParamsModule };
