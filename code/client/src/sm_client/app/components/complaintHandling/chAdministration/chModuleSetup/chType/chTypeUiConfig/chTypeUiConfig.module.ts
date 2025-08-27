import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { LanguageOptionsModule } from "src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module";
import { ChTypeUiConfigComponent } from "./chTypeUiConfig.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ChTypeUiConfigCauseCorrectiveActionModule } from "./chTypeUiConfigCauseCorrectiveAction/chTypeUiConfigCauseCorrectiveAction.module";
import { ChTypeUiConfigClosureModule } from "./chTypeUiConfigClosure/chTypeUiConfigClosure.module";
import { ChTypeUiConfigEvaluationModule } from "./chTypeUiConfigEvaluation/chTypeUiConfigEvaluation.module";
import { ChTypeUiConfigIdentificationModule } from "./chTypeUiConfigIdentification/chTypeUiConfigIdentification.module";
// TODO: Fix missing module - ChTypeUiConfigProductComplaintModule not exported from component
// import { ChTypeUiConfigProductComplaintModule } from './chTypeUiConfig.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ChTypeUiConfigIdentificationModule,
        // ChTypeUiConfigProductComplaintModule, // TODO: Fix missing module
        ChTypeUiConfigCauseCorrectiveActionModule,
        ChTypeUiConfigEvaluationModule,
        ChTypeUiConfigClosureModule,
        ChTypeUiConfigComponent
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: []
})
class ChTypeUiConfigModule { }

export { ChTypeUiConfigModule };
