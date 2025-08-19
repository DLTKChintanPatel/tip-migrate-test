import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule, DxNumberBoxModule, DxTextBoxModule } from "devextreme-angular";
import { DmTaskCodeFindFormModule } from "../../common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { ApqTaskPlanComponent } from "./apqTaskPlan.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { apqTaskPlanState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        ApqTaskPlanComponent
    ],
    exports: [
        ApqTaskPlanComponent
    ]
})
export class ApqTaskPlanModule {}