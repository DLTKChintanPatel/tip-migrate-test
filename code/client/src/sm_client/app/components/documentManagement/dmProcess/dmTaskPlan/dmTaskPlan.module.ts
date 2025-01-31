import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DmTaskPlanComponent } from "./dmTaskPlan.component";
import { dmTaskPlanState } from "./dmTaskPlan.state";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule, DxNumberBoxModule, DxTextBoxModule } from "devextreme-angular";
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DmTaskCodeFindFormModule } from "../../../common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.module";
import { TipTaskPlanCommonModule } from "../../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipAttachmentBarModule,
    DxHtmlEditorModule,
    TipZoomMemoFormModule,
    DmTaskCodeFindFormModule,
    DxTextBoxModule,
    DxNumberBoxModule,
    TipTaskPlanCommonModule,
    UIRouterModule.forChild({
      states: [
        dmTaskPlanState
      ]
    }),
  ],
  declarations: [DmTaskPlanComponent],
  
})
class DmTaskPlanModule { }

export { DmTaskPlanModule };