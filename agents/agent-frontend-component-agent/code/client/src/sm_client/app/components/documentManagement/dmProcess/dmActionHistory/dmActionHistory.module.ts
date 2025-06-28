import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { DmActionHistory } from "./dmActionHistory.component";
import { dmActionHistoryState } from "./dmActionHistory.state";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";

@NgModule({
    imports: [
      CommonModule,
      GridModule,
      TipAttachmentBarModule,
      DxHtmlEditorModule,
      TipInfoDrilldownModule,
      UIRouterModule.forChild({
        states: [
          dmActionHistoryState
        ]
      }),
    ],
    declarations: [ DmActionHistory ],
    exports: [
      DmActionHistory
    ]
  })
export class DmActionHistoryModule { }