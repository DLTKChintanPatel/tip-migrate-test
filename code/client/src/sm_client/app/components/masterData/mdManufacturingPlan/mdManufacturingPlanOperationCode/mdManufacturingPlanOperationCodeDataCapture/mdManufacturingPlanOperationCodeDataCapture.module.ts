// // LINT_TAG FC073231BE781BCC43B19A812CAD90DC3DFC0AFD67904E1FCA40990E86B1F091
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanOperationCodeDataCaptureState } from "./mdManufactruingPlanOperationCodeDataCapture.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanOperationCodeDataCaptureState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanOperationCodeDataCaptureModule { }

export { MdManufacturingPlanOperationCodeDataCaptureModule };
