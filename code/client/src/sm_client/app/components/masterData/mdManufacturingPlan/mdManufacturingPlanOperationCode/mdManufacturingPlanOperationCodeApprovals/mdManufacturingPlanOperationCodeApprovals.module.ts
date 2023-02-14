// // LINT_TAG 79309CFFFE5E83DED2A843AF997931EB7D078C1AD4728DCEE12BE61D910A440D

import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanOperationCodeApprovalsState } from './mdManufacturingPlanOperationCodeApprovals.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanOperationCodeApprovalsState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanOperationCodeApprovalsModule { }

export { MdManufacturingPlanOperationCodeApprovalsModule };
