import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { LanguageOptionsModule } from "src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module";
import { ChTypeUiConfigComponent } from "./chTypeUiConfig.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { chTypeUiConfigState } from ...;
import { ChTypeUiConfigCauseCorrectiveActiontModule } from "./chTypeUiConfigCauseCorrectiveAction/chTypeUiConfigCauseCorrectiveAction.module";
import { ChTypeUiConfigClosureModule } from "./chTypeUiConfigClosure/chTypeUiConfigClosure.module";
import { ChTypeUiConfigEvaluationModule } from "./chTypeUiConfigEvaluation/chTypeUiConfigEvaluation.module";
import { ChTypeUiConfigIdentificationModule } from "./chTypeUiConfigIdentification/chTypeUiConfigIdentification.module";
import { ChTypeUiConfigProductComplaintModule } from "./chTypeUiConfigProductComplaint/chTypeUiConfigProductComplaint.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ChTypeUiConfigIdentificationModule,
    ChTypeUiConfigProductComplaintModule,
    ChTypeUiConfigCauseCorrectiveActiontModule,
    ChTypeUiConfigEvaluationModule, 
    ChTypeUiConfigClosureModule,
  ],
  declarations: [ ChTypeUiConfigComponent ],
  
})
class ChTypeUiConfigModule { }

export { ChTypeUiConfigModule };
