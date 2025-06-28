import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeUiConfigFmeIdentificationState } from "./fmeTypeUiConfigFmeIdentification.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        fmeTypeUiConfigFmeIdentificationState
      ]
    }),
  ],
})
class FmeTypeUiConfigFmeIdentificationModule { }

export { FmeTypeUiConfigFmeIdentificationModule };
