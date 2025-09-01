// LINT_TAG 557D597260E6B78101327724935C3BF7936A07FE4FE4199AAF7ED9CD98263B0
'use strict';
import { NgModule } from "@angular/core";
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
import { RouteCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { GenericApprovalModule } from 'src/sm_client/app/components/common/genericApproval/genericApproval.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        //child modules
        GenericApprovalModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./specificInstructionApprovals.component').then(m => m., )
  }
]),
        DxCheckBoxModule,
        SpecificInstructionApprovalsComponent
    ],
})

class SpecificInstructionApprovalsModule { }

export { SpecificInstructionApprovalsModule };

