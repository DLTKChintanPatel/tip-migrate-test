import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { chTypeUiConfigCasueCorrectiveActionState } from "./chTypeUiConfigCauseCorrectiveAction.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        chTypeUiConfigCasueCorrectiveActionState
      ]
    }),
  ],
})
class ChTypeUiConfigCauseCorrectiveActiontModule { }

export { ChTypeUiConfigCauseCorrectiveActiontModule };
