'use strict';
import { NgModule } from "@angular/core";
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
import { WorkOrderStepWorkOrderApprovalModule } from "./workOrderStepWorkOrderApproval/workOrderStepWorkOrderApproval.module";
import { WorkOrderStepSpecificInstructionsModule } from "./workOrderStepSpecificInstructions/workOrderStepSpecificInstructions.module";
import {WorkOrderStepSpecificCriteriaModule } from "./workOrderStepSpecificCriteria/workOrderStepSpecificCriteria.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { AngularSplitModule } from "angular-split";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { DepartmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { RouteCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { DxTextBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./workOrderStepRelation.component').then(m => m.WorkOrderStepWorkOrderApprovalModule)
  }
]),
        WorkOrderStepRelationComponent
    ],
})

class WorkOrderStepRelationModule { }

export { WorkOrderStepRelationModule };