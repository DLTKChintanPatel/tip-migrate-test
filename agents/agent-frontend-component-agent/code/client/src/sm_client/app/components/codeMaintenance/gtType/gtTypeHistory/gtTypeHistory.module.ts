import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GtTypeHistory } from "./gtTypeHistory.component";
import { gtTypeHistoryState } from "./gtTypeHistory.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    declarations: [GtTypeHistory],
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
            states: [
                gtTypeHistoryState
            ]
        }),
        GridModule
    ]
})
  class GtTypeHistoryModule { }
  
  export { GtTypeHistoryModule };