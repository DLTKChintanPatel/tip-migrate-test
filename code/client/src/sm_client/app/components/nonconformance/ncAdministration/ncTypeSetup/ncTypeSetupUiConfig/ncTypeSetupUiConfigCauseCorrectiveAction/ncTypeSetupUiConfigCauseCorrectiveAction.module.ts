import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ncTypeSetupUiConfigCauseCorrectiveActionState } from './ncTypeSetupUiConfigCauseCorrectiveAction.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupUiConfigCauseCorrectiveActionState
      ]
    }),
  ],
})
class NcTypeSetupUiConfigCauseCorrectiveActionModule { }

export { NcTypeSetupUiConfigCauseCorrectiveActionModule };
