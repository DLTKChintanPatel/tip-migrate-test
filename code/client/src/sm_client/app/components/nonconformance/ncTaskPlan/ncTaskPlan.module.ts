import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule, DxNumberBoxModule, DxTextBoxModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { NcTaskPlanComponent } from "./ncTaskPlan.component";
import { NcTaskPlanState } from "./ncTaskPlan.state";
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
        DxNumberBoxModule,
        TipTaskPlanCommonModule,
        UIRouterModule.forChild({
          states: [
            NcTaskPlanState
          ]
        }),
    ],
    declarations: [
        NcTaskPlanComponent
    ],
    exports: [
        NcTaskPlanComponent
    ]
})
export class NcTaskPlanModule {}