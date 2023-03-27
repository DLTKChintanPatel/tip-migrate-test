import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeUiConfigCaCauseCorrectiveActionState } from "./uiConfigCaCauseCorrectiveAction.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeUiConfigCaCauseCorrectiveActionState
      ]
    }),
  ],
})
class caTypeUiConfigCaCorrectiveActionModule { }

export { caTypeUiConfigCaCorrectiveActionModule };
