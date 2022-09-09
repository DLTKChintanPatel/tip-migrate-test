import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ncTypeSetupUiConfigDispositionState } from './ncTypeSetupUiConfigDisposition.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupUiConfigDispositionState
      ]
    }),
  ],
})
class NcTypeSetupUiConfigDispositionModule { }

export { NcTypeSetupUiConfigDispositionModule };
