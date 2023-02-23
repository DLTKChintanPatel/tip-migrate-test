import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { DmTaskCodeFindFormModule } from "../../common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { RskTaskPlanComponent } from "./rskTaskPlan.component";
import { rskTaskPlanState } from "./rskTaskPlan.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        DmTaskCodeFindFormModule,
        DxHtmlEditorModule,
        DxTextBoxModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
          states: [ rskTaskPlanState ]
        }),
    ],
    declarations: [ RskTaskPlanComponent ],
    exports: []
})
export class RskTaskPlanModule {}