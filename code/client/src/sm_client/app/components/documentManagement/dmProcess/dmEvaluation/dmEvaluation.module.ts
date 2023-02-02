import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dmEvaluationState } from "./dmEvaluation.state";
import { DmEvaluationComponent } from "./dmEvaluation.component";


@NgModule({
  imports: [
    UIRouterModule.forChild({
        states: [
            dmEvaluationState
        ]
      }),
  ],
  declarations: [ DmEvaluationComponent ]
})
class DmEvaluationModule { }

export { DmEvaluationModule };