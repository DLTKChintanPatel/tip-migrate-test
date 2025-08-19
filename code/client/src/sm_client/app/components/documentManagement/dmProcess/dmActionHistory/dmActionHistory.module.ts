import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { DmActionHistory } from "./dmActionHistory.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { dmActionHistoryState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ DmActionHistory ],
    exports: [
      DmActionHistory
    ]
  })
export class DmActionHistoryModule { }