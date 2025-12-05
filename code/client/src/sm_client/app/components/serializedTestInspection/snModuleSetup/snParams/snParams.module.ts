import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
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

// MIGRATION: SnParams is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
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
        DownloadModuleTypeSettingsModule
        // MIGRATION: SnParams is now standalone and loaded via routes
        // SnParams removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
class SnParamsModule { }

export { SnParamsModule };
