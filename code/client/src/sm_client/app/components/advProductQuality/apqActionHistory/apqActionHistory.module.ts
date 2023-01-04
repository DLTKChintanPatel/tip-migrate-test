import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { ApqActionHistoryComponent } from "./apqActionHistory.component";
import { apqActionHistoryState } from "./apqActionHistory.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxHtmlEditorModule,
        TipInfoDrilldownModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
          states: [
            apqActionHistoryState
          ]
        }),
    ],
    declarations: [
        ApqActionHistoryComponent
    ],
    exports: [
        ApqActionHistoryComponent
    ]
})
export class ApqActionHistoryModule {}