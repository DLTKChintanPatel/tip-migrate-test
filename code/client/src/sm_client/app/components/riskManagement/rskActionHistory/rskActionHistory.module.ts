import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { RskActionHistoryComponent } from "./rskActionHistory.component";
import { rskActionHistoryState } from "./rskActionHistory.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipInfoDrilldownModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
          states: [ rskActionHistoryState ]
        }),
    ],
    declarations: [ RskActionHistoryComponent ],
    exports: []
})
export class RskActionHistoryModule {}