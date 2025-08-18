import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { UiConfiguration } from "./uiConfiguration.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { UiConfigurationState } from ...;
import { RiSetupUiConfigIdentificationModule } from "./riSetupUiConfigIdentification/riSetupUiConfigIdentification.module";
import { RiSetupUiConfigNonTraceableResultModule } from "./riSetupUiConfigNonTraceableResult/riSetupUiConfigNonTraceableResult.module";
import { RiSetupUiConfigTraceableResultModule } from "./riSetupUiConfigTraceableResult/riSetupUiConfigTraceableResult.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RiSetupUiConfigIdentificationModule,
    RiSetupUiConfigNonTraceableResultModule,
    RiSetupUiConfigTraceableResultModule
  ],
  declarations: [ UiConfiguration ],
  
})
class UiConfigurationModule { }

export { UiConfigurationModule };
