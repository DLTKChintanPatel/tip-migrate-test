'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { WorkOrderStepRelationComponent } from "./workOrderStepRelation.component";
import { WorkOrderStepRelationState } from "./workOrderStepRelation.state";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { WorkOrderStepWorkOrderApprovalModule } from "./workOrderStepWorkOrderApproval/workOrderStepWorkOrderApproval.module";
import { WorkOrderStepSpecificInstructionsModule } from "./workOrderStepSpecificInstructions/workOrderStepSpecificInstructions.module";
import {WorkOrderStepSpecificCriteriaModule } from "./workOrderStepSpecificCriteria/workOrderStepSpecificCriteria.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { AngularSplitModule } from "angular-split";
import { OperationFindFormModule } from "../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { DepartmentFindFormModule } from "../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { RouteCodeFindFormModule } from "../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxTextBoxModule } from "devextreme-angular";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      AngularSplitModule,
      //child modules
      WorkOrderStepWorkOrderApprovalModule,
      WorkOrderStepSpecificInstructionsModule,
      WorkOrderStepSpecificCriteriaModule,
      TipAttachmentBarModule,
      OperationFindFormModule,
      DepartmentFindFormModule,
      RouteCodeFindFormModule,
      WorkCenterFindFormModule,
      WorkOrderFindFormModule,
      TipAttributeDirectivesModule,
      DxTextBoxModule,
      UIRouterModule.forChild({
        states: [
            WorkOrderStepRelationState
        ]
      }),
    ],
    declarations: [WorkOrderStepRelationComponent],
  })

class WorkOrderStepRelationModule { }

export { WorkOrderStepRelationModule };