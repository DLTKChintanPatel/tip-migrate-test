// // LINT_TAG 8E2130CBBEDB3DC67CACC8B57E3EA24AE64F1B8855F9AD5880A9B741186C5C4D
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanOperationCodeDetailsState } from "./mdManufacturingPlanOpeationCodeDetails.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanOperationCodeDetailsState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanOperationCodeDetailsModule { }

export { MdManufacturingPlanOperationCodeDetailsModule };
