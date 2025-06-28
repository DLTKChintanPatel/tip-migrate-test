import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeUiConfigCaDiscrepancyState } from "./uiConfigCaDiscrepancy.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeUiConfigCaDiscrepancyState
      ]
    }),
  ],
})
class caTypeUiConfigCaDiscrepancyModule { }

export { caTypeUiConfigCaDiscrepancyModule };
