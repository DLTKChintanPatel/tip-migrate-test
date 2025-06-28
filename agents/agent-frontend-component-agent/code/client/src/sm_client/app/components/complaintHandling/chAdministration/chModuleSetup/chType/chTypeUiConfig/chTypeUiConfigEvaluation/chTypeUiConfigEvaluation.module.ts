import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { chTypeUiConfigEvaluationState } from "./chTypeUiConfigEvaluation.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        chTypeUiConfigEvaluationState
      ]
    }),
  ],
})
class ChTypeUiConfigEvaluationModule { }

export { ChTypeUiConfigEvaluationModule };
