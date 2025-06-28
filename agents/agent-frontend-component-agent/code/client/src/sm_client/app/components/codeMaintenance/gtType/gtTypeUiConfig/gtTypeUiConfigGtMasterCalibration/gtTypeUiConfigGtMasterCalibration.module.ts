import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { gtTypeUiConfigGtMasterCalibrationState } from "./gtTypeUiConfigGtMasterCalibration.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        gtTypeUiConfigGtMasterCalibrationState
      ]
    }),
  ],
})
class GtTypeUiConfigGtMasterCalibrationModule { }

export { GtTypeUiConfigGtMasterCalibrationModule };
