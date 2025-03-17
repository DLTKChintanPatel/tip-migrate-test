import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule, DxNumberBoxModule, DxTextBoxModule } from "devextreme-angular";
import { DmTaskCodeFindFormModule } from "../../common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { ApqTaskPlanComponent } from "./apqTaskPlan.component";
import { apqTaskPlanState } from "./apqTaskPlan.state";
import { TipTaskPlanCommonModule } from "../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        DxHtmlEditorModule,
        DxTextBoxModule,
        DxNumberBoxModule,
        TipAttachmentBarModule,
        DmTaskCodeFindFormModule,
        TipTaskPlanCommonModule,
        UIRouterModule.forChild({
          states: [
            apqTaskPlanState
          ]
        }),
    ],
    declarations: [
        ApqTaskPlanComponent
    ],
    exports: [
        ApqTaskPlanComponent
    ]
})
export class ApqTaskPlanModule {}