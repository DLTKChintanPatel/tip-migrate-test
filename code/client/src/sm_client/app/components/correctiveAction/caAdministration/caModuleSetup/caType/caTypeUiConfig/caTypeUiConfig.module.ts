import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { CaTypeUiConfig } from "./caTypeUiConfig.component";
import { caTypeUiConfigState } from "./caTypeUiConfig.state";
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
    UIRouterModule.forChild({
      states: [
        caTypeUiConfigState
      ]
    })
  ],
  declarations: [ CaTypeUiConfig ],
  entryComponents: []
})
class CaTypeUiConfigModule { }

export { CaTypeUiConfigModule };
