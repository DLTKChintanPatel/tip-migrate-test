import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { gtTypeUiConfigGtMasterIdentificationState } from "./gtTypeUiConfigGtMasterIdentification.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        gtTypeUiConfigGtMasterIdentificationState
      ]
    }),
  ],
})
class GtTypeUiConfigGtMasterIdentificationModule { }

export { GtTypeUiConfigGtMasterIdentificationModule };
