// // LINT_TAG 5AD68375BC1D1ECA180EF7822415FCCDEC6EA0DB47F7AB6880669BDB1EA3C32A

import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanOperationCodeQueryState } from "./mdManufacturingPlanOperationCodeQuery.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanOperationCodeQueryState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanOperationCodeQueryModule { }

export { MdManufacturingPlanOperationCodeQueryModule };
