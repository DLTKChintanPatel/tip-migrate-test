import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { gtTypeUiConfigGtMasterToolStatusState } from "./gtTypeUiConfigGtMasterMasterToolStatus.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        gtTypeUiConfigGtMasterToolStatusState
      ]
    }),
  ],
})
class GtTypeUiConfigGtMasterToolStatusModule { }

export { GtTypeUiConfigGtMasterToolStatusModule };
