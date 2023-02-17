import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { chTypeUiConfigIdentificationState } from "./chTypeUiConfigIdentification.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        chTypeUiConfigIdentificationState
      ]
    }),
  ],
})
class ChTypeUiConfigIdentificationModule { }

export { ChTypeUiConfigIdentificationModule };
