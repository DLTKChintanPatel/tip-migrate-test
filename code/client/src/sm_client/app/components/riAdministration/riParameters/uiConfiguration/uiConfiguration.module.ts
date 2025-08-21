import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { UiConfiguration } from "./uiConfiguration.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiSetupUiConfigIdentificationModule } from "./riSetupUiConfigIdentification/riSetupUiConfigIdentification.module";
import { RiSetupUiConfigNonTraceableResultModule } from "./riSetupUiConfigNonTraceableResult/riSetupUiConfigNonTraceableResult.module";
import { RiSetupUiConfigTraceableResultModule } from './riSetupUiConfigTraceableResult/riSetupUiConfigTraceableResult.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RiSetupUiConfigIdentificationModule,
        RiSetupUiConfigNonTraceableResultModule,
        RiSetupUiConfigTraceableResultModule,
        UiConfiguration
    ],
})
class UiConfigurationModule { }

export { UiConfigurationModule };
