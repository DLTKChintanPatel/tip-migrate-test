// LINT_TAG C5240C85E25906A903F22A5DF3F2C4336BBAFBD958999896ACDDC8D090AEF602
'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanComponent } from "./mdManufacturingPlan.component";
import { mdManufacturingPlanState } from "./mdManufacturingPlan.state";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { MdManufacturingPlanListModule } from "./mdManufacturingPlanList/mdManufacturingPlanList.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { MdManufacturingPlanFormViewModule } from "./mdManufacturingPlanFormView/mdManufacturingPlanFormView.module";
import { MdManufacturingPlanOperationCodeModule } from "./mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCode.module";
import { MdManufacturingPlanApprovalModule } from "./mdManufacturingPlanApproval/mdManufacturingPlanApproval.module";
import { MdManufacturingPlanRoutingModule } from "./mdManufacturingPlanRouting/mdManufacturingPlanRouting.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { MdManufacturingPlanRoutingApprovalsModule } from "./mdManufacturingPlanRouting/mdManufacturingPlanRoutingApprovals/mdManufacturingPlanRoutingApprovals.module";
import { MdManufacturingPlanSpecificInstructionsModule } from "./mdManufacturingPlanSpecificInstructions/mdManufacturingPlanSpecificInstructions.module";


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      //child modules
      MdManufacturingPlanListModule,
      MdManufacturingPlanFormViewModule,
      MdManufacturingPlanOperationCodeModule,
      MdManufacturingPlanApprovalModule,
      MdManufacturingPlanRoutingModule,
      WorkOrderFindFormModule,
      MdManufacturingPlanRoutingApprovalsModule,
      MdManufacturingPlanSpecificInstructionsModule,
      DxCheckBoxModule,
      TipAttachmentBarModule,
      UIRouterModule.forChild({
        states: [
            mdManufacturingPlanState
        ]
      }),
    ],
    declarations: [MdManufacturingPlanComponent]
  })

class MdManufacturingPlanModule { }

export { MdManufacturingPlanModule };




