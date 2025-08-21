import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { LanguageOptionsModule } from "src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module";
import { RskTypeUiConfigComponent } from "./uiConfig.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { UiConfigRskClosureModule } from "./uiConfigRskClosure/uiConfigRskClosure.module";
import { UiConfigRskIdentificationModule } from "./uiConfigRskIdentification/uiConfigRskIdentification.module";
import { UiConfigRskProcessingModule } from './uiConfigRskProcessing/uiConfigRskProcessing.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsModule,
        UiConfigRskIdentificationModule,
        UiConfigRskProcessingModule,
        UiConfigRskClosureModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RskTypeUiConfigComponent
    ]
})
export class RskTypeUiConfigModule {}