import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { CodeusageModule } from "./codeUsage/codeUsage.module";
import { IntegrationModule } from "./integration/integration.module";
import { SkiplotModule } from "./skipLot/skipLot.module";
import { DefaultModule } from "./default/default.module";
import { CriteriaModule } from "./criteria/criteria.module";
import { ValidationModule } from "./validation/validation.module";
import { CommentsModule } from "./comments/comments.module";
import { SamplingModule } from "./sampling/sampling.module";
import { ReportsetupModule } from "./reportSetup/reportSetup.module";
import { RevisionhistoryModule } from "./revisionHistory/revisionHistory.module";
import { UiConfigurationModule } from "./uiConfiguration/uiConfiguration.module";
import { DownloadModuleTypeSettingsModule } from '../../downloadModuleTypeSettings/downloadModuleTypeSettings.module';
import { RiParameters } from './riParameters.component';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        CodeusageModule,
        IntegrationModule,
        ValidationModule,
        SkiplotModule,
        DefaultModule,
        CriteriaModule,
        CommentsModule,
        SamplingModule,
        ReportsetupModule,
        RevisionhistoryModule,
        UiConfigurationModule,
        DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    children: []
  }
]),
        RiParameters
    ],
})
class RiParametersModule { }

export { RiParametersModule };
