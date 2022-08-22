import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeCaPopUpState } from "./caPopUp.state";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CaTypeCaPopUp } from "./caPopUp.component";
import { TipTreeListModule } from '../../../../../tipBasicComponents/tip-tree-list/tip-tree-list.module';
import { DxHtmlEditorModule } from "devextreme-angular";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipAttachmentBarModule,
    TipTreeListModule,
    DxHtmlEditorModule,
    UIRouterModule.forChild({
      states: [
        caTypeCaPopUpState
      ]
    }),
  ],
  declarations: [ CaTypeCaPopUp ],
  entryComponents: []
})
class CaTypeCaPopUpModule { }

export { CaTypeCaPopUpModule };
