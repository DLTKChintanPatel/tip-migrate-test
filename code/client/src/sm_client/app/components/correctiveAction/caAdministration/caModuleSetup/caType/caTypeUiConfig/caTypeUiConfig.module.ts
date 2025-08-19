import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { CaTypeUiConfig } from "./caTypeUiConfig.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeUiConfigState } from ...;
import { caTypeUiConfigCaIdentificationModule } from "./uiConfigCaIdentification/uiConfigCaIdentification.module";
import { caTypeUiConfigCaDiscrepancyModule } from "./uiConfigCaDiscrepancy/uiConfigCaDiscrepancy.module";
import { caTypeUiConfigCaCorrectiveActionModule } from "./uiConfigCaCauseCorrectiveAction/uiConfigCaCauseCorrectiveAction.module";
import { caTypeUiConfigCaFollowUpModule } from "./uiConfigCaFollowUp/uiConfigCaFollowUp.module";
import { caTypeUiConfigCaClosureModule } from "./uiConfigCaClosure/uiConfigCaClosure.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
    caTypeUiConfigCaIdentificationModule,
    caTypeUiConfigCaDiscrepancyModule,
    caTypeUiConfigCaCorrectiveActionModule,
    caTypeUiConfigCaFollowUpModule,
    caTypeUiConfigCaClosureModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ CaTypeUiConfig ],
  
})
class CaTypeUiConfigModule { }

export { CaTypeUiConfigModule };
