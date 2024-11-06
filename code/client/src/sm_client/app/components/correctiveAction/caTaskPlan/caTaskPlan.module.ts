import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CaTaskPlanComponent } from "./caTaskPlan.component";
import { CaTaskPlanState } from "./caTaskPlan.state";
import { TipTaskPlanCommonModule } from "../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.module";
@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        ReassigneeFindFormModule,
        DxTextBoxModule,
        LoginIdFindFormModule,
        TipInfoDrilldownModule,
        TipTaskPlanCommonModule,
        UIRouterModule.forChild({
          states: [
            CaTaskPlanState
          ]
        }),
    ],
    declarations: [
        CaTaskPlanComponent
    ],
    exports: [
        CaTaskPlanComponent
    ]
})
export class CaTaskPlanModule {}