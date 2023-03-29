import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { UiConfiguration } from "./uiConfiguration.component";
import { UiConfigurationState } from "./uiConfiguration.state";
import { RiSetupUiConfigIdentificationModule } from "./riSetupUiConfigIdentification/riSetupUiConfigIdentification.module";
import { RiSetupUiConfigNonTraceableResultModule } from "./riSetupUiConfigNonTraceableResult/riSetupUiConfigNonTraceableResult.module";
import { RiSetupUiConfigTraceableResultModule } from "./riSetupUiConfigTraceableResult/riSetupUiConfigTraceableResult.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    UIRouterModule.forChild({
      states: [
        UiConfigurationState
      ]
    }),
    RiSetupUiConfigIdentificationModule,
    RiSetupUiConfigNonTraceableResultModule,
    RiSetupUiConfigTraceableResultModule
  ],
  declarations: [ UiConfiguration ],
  entryComponents: []
})
class UiConfigurationModule { }

export { UiConfigurationModule };
