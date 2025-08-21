import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { LanguageOptionsModule } from "src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module";
import { CmTypeUiConfig } from "./uiConfig.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CmTypeUiConfigCmClosureModule } from "./uiConfigCmClosure/uiConfigCmClosure.module";
import { CmTypeUiConfigCmIdentificationModule } from "./uiConfigCmIdentification/uiConfigCmIdentification.module";
import { CmTypeUiConfigCmProcessingModule } from './uiConfigCmProcessing/uiConfigCmProcessing.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CmTypeUiConfigCmIdentificationModule,
        CmTypeUiConfigCmProcessingModule,
        CmTypeUiConfigCmClosureModule,
        CmTypeUiConfig
    ],
})
class CmTypeUiConfigModule { }

export { CmTypeUiConfigModule };
