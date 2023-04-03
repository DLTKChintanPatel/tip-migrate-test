import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { gtTypeUiConfigGtMasterPropertyRecordState } from "./gtTypeUiConfigGtMasterPropertyRecord.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        gtTypeUiConfigGtMasterPropertyRecordState
      ]
    }),
  ],
})
class GtTypeUiConfigGtMasterPropertyRecordModule { }

export { GtTypeUiConfigGtMasterPropertyRecordModule };
