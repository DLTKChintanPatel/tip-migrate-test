import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { LanguageOptionsModule } from "src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module";
import { ChTypeUiConfigComponent } from "./chTypeUiConfig.component";
import { chTypeUiConfigState } from "./chTypeUiConfig.state";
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
    UIRouterModule.forChild({
      states: [
        chTypeUiConfigState
      ]
    }),
    ChTypeUiConfigIdentificationModule,
    ChTypeUiConfigProductComplaintModule,
    ChTypeUiConfigCauseCorrectiveActiontModule,
    ChTypeUiConfigEvaluationModule, 
    ChTypeUiConfigClosureModule,
  ],
  declarations: [ ChTypeUiConfigComponent ],
  entryComponents: []
})
class ChTypeUiConfigModule { }

export { ChTypeUiConfigModule };
