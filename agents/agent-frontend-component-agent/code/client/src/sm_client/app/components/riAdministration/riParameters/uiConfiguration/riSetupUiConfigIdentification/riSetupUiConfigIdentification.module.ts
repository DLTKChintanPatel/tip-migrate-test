import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { riSetupUiConfigIdentificationState } from './riSetupUiConfigIdentification.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        riSetupUiConfigIdentificationState
      ]
    }),
  ],
})
class RiSetupUiConfigIdentificationModule { }

export { RiSetupUiConfigIdentificationModule };
