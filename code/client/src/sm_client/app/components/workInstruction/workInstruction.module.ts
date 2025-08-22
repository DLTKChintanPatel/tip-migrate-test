'use strict';
// Generic
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { WorkInstructionRoutingModule } from './workInstruction-routing.module'; 
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
// Module
import { WorkInstructionController } from "./workInstruction.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { WorkInstructionQueryModule } from "./workInstructionQuery/workInstructionQuery.module";
import { WorkInstructionListModule } from "./workInstructionList/workInstructionList.module";
import { WorkInstructionSpecificCriteriaModule } from "./workInstructionSpecificCriteria/workInstructionSpecificCriteria.module";
import { WorkInstructionSpecificInstructionsModule} from "./workInstructionSpecificInstructions/workInstructionSpecificInstructions.module";
import { WorkOrderApprovalModule } from "./workOrderApproval/workOrderApproval.module";
import { WorkInstructionStepRelationModule } from "./workInstructionStepRelation/workInstructionStepRelation.module";
import { WorkOrderStepRelationModule } from "./workOrderStepRelation/workOrderStepRelation.module";
//Find forms
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { RouteCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { StepOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { MassUpdateRouteModule } from "./workInstructionModals/massUpdateRoute/massUpdateRoute.module";
import { MassUpdateWorkOrderModule } from "./workInstructionModals/massUpdateWorkOrder/massUpdateWorkOrder.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// TipZoomMemoFormModule import removed - not exported from component

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GridModule,
        //child modules
        WorkInstructionQueryModule,
        WorkInstructionListModule,
        WorkInstructionSpecificCriteriaModule,
        WorkInstructionSpecificInstructionsModule,
        WorkOrderApprovalModule,
        WorkInstructionStepRelationModule,
        WorkOrderStepRelationModule,
        //find forms
        WorkOrderFindFormModule,
        PartNumberFindFormModule,
        RouteCodeFindFormModule,
        StepOrderFindFormModule,
        TipDownloadFileModule,
        MassUpdateRouteModule,
        MassUpdateWorkOrderModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        // TipZoomMemoFormModule removed - not exported from component
        // MIGRATION: Angular Router will be configured separately
        WorkInstructionRoutingModule,
        WorkInstructionController
    ],
})

class WorkInstructionModule { }

export { WorkInstructionModule };