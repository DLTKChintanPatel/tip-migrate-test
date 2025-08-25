import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { CaTypeUiConfig } from "./caTypeUiConfig.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { caTypeUiConfigCaIdentificationModule } from "./uiConfigCaIdentification/uiConfigCaIdentification.module";
import { caTypeUiConfigCaDiscrepancyModule } from "./uiConfigCaDiscrepancy/uiConfigCaDiscrepancy.module";
import { caTypeUiConfigCaCorrectiveActionModule } from "./uiConfigCaCauseCorrectiveAction/uiConfigCaCauseCorrectiveAction.module";
import { caTypeUiConfigCaFollowUpModule } from "./uiConfigCaFollowUp/uiConfigCaFollowUp.module";
// caTypeUiConfigCaClosureModule import removed - was empty class from component file

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsModule,
        caTypeUiConfigCaIdentificationModule,
        caTypeUiConfigCaDiscrepancyModule,
        caTypeUiConfigCaCorrectiveActionModule,
        caTypeUiConfigCaFollowUpModule,
        // caTypeUiConfigCaClosureModule removed - was empty class, not real NgModule
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        CaTypeUiConfig
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class CaTypeUiConfigModule { }

export { CaTypeUiConfigModule };
