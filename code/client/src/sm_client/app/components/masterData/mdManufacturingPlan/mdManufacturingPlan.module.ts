// LINT_TAG C5240C85E25906A903F22A5DF3F2C4336BBAFBD958999896ACDDC8D090AEF602
'use strict';
import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { MdManufacturingPlanListModule } from "./mdManufacturingPlanList/mdManufacturingPlanList.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { MdManufacturingPlanFormViewModule } from "./mdManufacturingPlanFormView/mdManufacturingPlanFormView.module";
import { MdManufacturingPlanOperationCodeModule } from "./mdManufacturingPlanOperationCode/mdManufacturingPlanOperationCode.module";
import { MdManufacturingPlanApprovalModule } from "./mdManufacturingPlanApproval/mdManufacturingPlanApproval.module";
import { MdManufacturingPlanRoutingModule } from "./mdManufacturingPlanRouting/mdManufacturingPlanRouting.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { MdManufacturingPlanRoutingApprovalsModule } from "./mdManufacturingPlanRouting/mdManufacturingPlanRoutingApprovals/mdManufacturingPlanRoutingApprovals.module";
import { MdManufacturingPlanSpecificInstructionsModule } from './mdManufacturingPlanSpecificInstructions/mdManufacturingPlanSpecificInstructions.module';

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./mdManufacturingPlan.component').then(m => m.MdManufacturingPlanListModule)
  }
]),
        MdManufacturingPlanComponent
    ],
})

class MdManufacturingPlanModule { }

export { MdManufacturingPlanModule };

