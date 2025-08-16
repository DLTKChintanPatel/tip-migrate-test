import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { caFollowUpState } from "./caFollowUp.state";
import { CaFollowUpComponent } from "./caFollowUp.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { Ca6mPopUpModule } from "../ca6mPopUp/ca6mPopUp.module";

@NgModule({
  imports: [
    CommonModule,
    GridModule,
    FormsModule,
    TipAdminUiDrawerModule,
    TipQaUiModule,
    TipUiSortableModule,
    DragDropModule,
    TipInfoDrilldownModule,
    TipValidationTypeInfoModule,
    TipAttachmentBarModule,
    DataSegmentFindFormModule,
    ReassigneeFindFormModule,
    TipZoomMemoFormModule,
    DxTextBoxModule,
    Ca6mPopUpModule,
    DxHtmlEditorModule,
    UIRouterModule.forChild({
      states: [
        caFollowUpState
      ]
    }),
  ],
  declarations: [
    CaFollowUpComponent
  ],
  exports: [
    CaFollowUpComponent
  ]
})
export class CaFollowUpModule { }