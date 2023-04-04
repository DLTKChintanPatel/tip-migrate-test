import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { gtProcessIdentState } from './gtProcessIdent.state';
import { GtProcessIdent } from './gtProcessIdent.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipZoomMemoFormModule,
    TipQaUiModule,
    UIRouterModule.forChild({
      states: [
        gtProcessIdentState
      ]
    }),
  ],
  declarations: [GtProcessIdent]
})
class GtProcessIdentModule { }

export { GtProcessIdentModule };
