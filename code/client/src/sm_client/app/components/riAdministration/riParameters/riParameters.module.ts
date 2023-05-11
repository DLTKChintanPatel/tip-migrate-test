import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RiParameters }  from './riParameters.component';
import { riParametersState } from './riParameters.state';
import { FormsModule } from "@angular/forms";
import { ActivationModule } from "./activation/activation.module";
import { CodeusageModule } from "./codeUsage/codeUsage.module";
import { IntegrationModule } from "./integration/integration.module";
import { SkipLotModule } from "./skipLot/skipLot.module";
import { DefaultModule } from "./default/default.module";
import { CriteriaModule } from "./criteria/criteria.module";
import { ValidationModule } from "./validation/validation.module";
import { CommentsModule } from "./comments/comments.module";
import { SamplingModule } from "./sampling/sampling.module";
import { ReportSetupModule } from "./reportSetup/reportSetup.module";
import { RevisionHistoryModule } from "./revisionHistory/revisionHistory.module";
import { UiConfigurationModule } from "./uiConfiguration/uiConfiguration.module";
import { DownloadModuleTypeSettingsModule } from "../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";
@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    ActivationModule,
    CodeusageModule,
    IntegrationModule,
    ValidationModule,
    SkipLotModule,
    DefaultModule,
    CriteriaModule,
    CommentsModule,
    SamplingModule,
    ReportSetupModule,
    RevisionHistoryModule,
    UiConfigurationModule,
    DownloadModuleTypeSettingsModule,
    UIRouterModule.forChild({
      states: [
        riParametersState
      ]
    }),
  ],
  declarations: [ RiParameters ],
  entryComponents: []
})
class RiParametersModule { }

export { RiParametersModule };
