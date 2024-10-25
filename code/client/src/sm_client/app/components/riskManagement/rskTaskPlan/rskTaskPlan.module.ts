import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipLinkedCaCreationPromptModule } from "../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { RskTaskPlanComponent } from "./rskTaskPlan.component";
import { rskTaskPlanState } from "./rskTaskPlan.state";
import { TipTaskPlanCommonModule } from "../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxHtmlEditorModule,
        DxTextBoxModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        TipLinkedCaCreationPromptModule,
        TipTaskPlanCommonModule,
        UIRouterModule.forChild({
          states: [ rskTaskPlanState ]
        }),
    ],
    declarations: [ RskTaskPlanComponent ],
    exports: []
})
export class RskTaskPlanModule {}