import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FmeTaskPlanComponent } from "./fmeTaskPlan.component";
import { TipLinkedCaCreationPromptModule } from "../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { DetectionControlFindFormModule } from "src/sm_client/app/components/common/findFormAngular/detectionControlFindForm/detectionControlFindForm.module";
import { PreventionControlFindFormModule } from "src/sm_client/app/components/common/findFormAngular/preventionControlFindForm/preventionControlFindForm.module";
import { FailureModeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/failureModeFindForm/failureModeFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DxTextBoxModule } from "devextreme-angular";
import { TipTaskPlanCommonModule } from "../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.module";
import { TipAgGridModule } from "../../tipBasicComponents/ag-grid/tip-ag-grid.module";

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        TipAgGridModule,
        FormsModule,
        TipZoomMemoFormModule,
        LoginIdFindFormModule,
        GridModule,
        TipLinkedCaCreationPromptModule,
        DetectionControlFindFormModule,
        PreventionControlFindFormModule,
        FailureModeFindFormModule,
        ReassigneeFindFormModule,
        DxTextBoxModule,
        TipTaskPlanCommonModule,
        FmeTaskPlanComponent
    ],
    // FmeTaskPlanComponent is standalone, so do not declare it here
    // declarations: [FmeTaskPlanComponent],
    exports: [FmeTaskPlanComponent]
})
export class FmeTaskPlanModule {};
