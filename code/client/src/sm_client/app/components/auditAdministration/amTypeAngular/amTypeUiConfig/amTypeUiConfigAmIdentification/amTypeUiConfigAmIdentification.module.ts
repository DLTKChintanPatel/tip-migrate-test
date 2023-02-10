import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { amTypeUiConfigAmIdentificationState } from "./amTypeUiConfigAmIdentification.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        amTypeUiConfigAmIdentificationState
      ]
    }),
  ],
})
class AmTypeUiConfigAmIdentificationModule { }

export { AmTypeUiConfigAmIdentificationModule };
