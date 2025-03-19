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
import { Popup5WhyModule } from "src/sm_client/app/components/5WhyPopup/5WhyPopup.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipPopupModule } from "src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.module";
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipAttachmentBarModule,
    TipTreeListModule,
    DxHtmlEditorModule,
    Popup5WhyModule,
    TipAttributeDirectivesModule,
    TipPopupModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        caTypeCaPopUpState
      ]
    }),
  ],
  declarations: [ CaTypeCaPopUp ],
  
})
class CaTypeCaPopUpModule { }

export { CaTypeCaPopUpModule };
