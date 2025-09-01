// // // LINT_TAG 5F0A4AD5B563E2D00259A84386FBD3E573CF351EA3721AFD6DEDDE2C918F83B4
'use strict';
import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { AngularSplitModule } from 'angular-split';
import { RouteCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { SpecificInstructionDetailsModule } from "./specificInstructionDetails/specificInstructionDetails.module";
import { SpecificInstructionQueryModule } from "./specificInstructionQuery/specificInstructionQuery.module";
import { SpecificInstructionListModule } from "./specificInstructionList/specificInstructionList.module";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
import { SpecificInstructionApprovalsModule } from "./specificInstructionApprovals/specificInstructionApprovals.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        //child modules
        // DxCheckBoxModule,
        TipAttachmentBarModule,
        AngularSplitModule,
        FindFormModule,
        PartNumberFindFormModule,
        OperationFindFormModule,
        WorkOrderFindFormModule,
        RouteCodeFindFormModule,
        SpecificInstructionDetailsModule,
        SpecificInstructionQueryModule,
        SpecificInstructionListModule,
        SpecificInstructionApprovalsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./specificInstruction.component').then(m => m.SpecificInstructionDetailsModule)
  }
]),
        SpecificInstructionComponent
    ],
    exports: [
        ],
})

class SpecificInstructionModule { }

export { SpecificInstructionModule };

