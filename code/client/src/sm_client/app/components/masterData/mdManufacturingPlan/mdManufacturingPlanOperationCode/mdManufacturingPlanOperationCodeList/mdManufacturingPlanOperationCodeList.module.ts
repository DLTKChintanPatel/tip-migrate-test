
// // LINT_TAG E603BAAAA160F6E02EC6A59D609702721BAEA5C71BE939FE3D3131FE38A459BE
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanOperationCodeListState } from "./mdManufacturingPlanOperationCodeList.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanOperationCodeListState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanOperationCodeListModule { }

export { MdManufacturingPlanOperationCodeListModule };


