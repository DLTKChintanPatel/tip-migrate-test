// LINT_TAG 557D597260E6B78101327724935C3BF7936A07FE4FE4199AAF7ED9CD98263B0
'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { SpecificInstructionApprovalsComponent } from "./specificInstructionApprovals.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { specificInstructionApprovalsState } from ...;
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { GenericApprovalModule } from "../../../common/genericApproval/genericApproval.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      //child modules
      GenericApprovalModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SpecificInstructionApprovalsComponent]
  })

class SpecificInstructionApprovalsModule { }

export { SpecificInstructionApprovalsModule };

