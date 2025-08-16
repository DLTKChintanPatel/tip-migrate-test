import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { caClosureState } from "./caClosure.state";
import { CaClosureComponent } from "./caClosure.component";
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
    DxHtmlEditorModule,
    UIRouterModule.forChild({
      states: [
        caClosureState
      ]
    }),
  ],
  declarations: [
    CaClosureComponent
  ],
  exports: [
    CaClosureComponent
  ]
})
export class CaClosureModule { }