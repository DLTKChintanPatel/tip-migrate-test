import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { fmeTaskPlanState } from "./fmeTaskPlan.state";
import { FmeTaskPlanComponent } from "./fmeTaskPlan.component";
import { TipLinkedCaCreationPromptModule } from "../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { DetectionControlFindFormModule } from "../../common/findFormAngular/detectionControlFindForm/detectionControlFindForm.module";
import { PreventionControlFindFormModule } from "../../common/findFormAngular/preventionControlFindForm/preventionControlFindForm.module";
import { FailureModeFindFormModule } from "../../common/findFormAngular/failureModeFindForm/failureModeFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DxTextBoxModule } from "devextreme-angular";
import { TipTaskPlanCommonModule } from "../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.module";
import { TipAgGridModule } from "../../tipBasicComponents/ag-grid/tip-ag-grid.module";

@NgModule({
    imports: [
        CommonModule,
        TipAgGridModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [fmeTaskPlanState]
        }),
        TipZoomMemoFormModule,
        LoginIdFindFormModule,
        GridModule,
        TipLinkedCaCreationPromptModule,
        DetectionControlFindFormModule,
        PreventionControlFindFormModule,
        FailureModeFindFormModule,
        ReassigneeFindFormModule,
        DxTextBoxModule,
        TipTaskPlanCommonModule
    ],
    declarations: [FmeTaskPlanComponent],
    exports: [FmeTaskPlanComponent]
})
export class FmeTaskPlanModule {};