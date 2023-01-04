import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ncTypeSetupUiConfigClosureState } from './ncTypeSetupUiConfigClosure.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupUiConfigClosureState
      ]
    }),
  ],
})
class NcTypeSetupUiConfigClosureModule { }

export { NcTypeSetupUiConfigClosureModule };
