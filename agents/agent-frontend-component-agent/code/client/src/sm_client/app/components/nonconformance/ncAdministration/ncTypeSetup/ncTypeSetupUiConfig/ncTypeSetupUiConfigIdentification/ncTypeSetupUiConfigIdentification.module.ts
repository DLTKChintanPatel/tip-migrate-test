import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ncTypeSetupUiConfigIdentificationState } from './ncTypeSetupUiConfigIdentification.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupUiConfigIdentificationState
      ]
    }),
  ],
})
class NcTypeSetupUiConfigIdentificationModule { }

export { NcTypeSetupUiConfigIdentificationModule };
