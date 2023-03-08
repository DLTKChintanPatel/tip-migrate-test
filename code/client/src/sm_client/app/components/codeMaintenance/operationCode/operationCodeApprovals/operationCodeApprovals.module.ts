// // LINT_TAG A3D31BF012936E79B9A1654DC17687287D4AEC322A4B938D8F8841FF5FD4A0E7
'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationCodeApprovalsComponent } from "./operationCodeApprovals.component";
import { operationCodeApprovalsState } from "./operationCodeApprovals.state";
import { GenericApprovalModule } from "../../../common/genericApproval/genericApproval.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      GridModule,
      GenericApprovalModule,
      UIRouterModule.forChild({
        states: [
            operationCodeApprovalsState
        ]
      }),
    ],
    declarations: [OperationCodeApprovalsComponent]
  })

class OperationCodeApprovalsModule { }

export { OperationCodeApprovalsModule };
