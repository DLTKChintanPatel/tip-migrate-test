import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DmTypeHistory } from "./dmTypeHistory.component";
import { dmTypeHistoryState } from "./dmTypeHistory.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    declarations: [DmTypeHistory],
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
            states: [
                dmTypeHistoryState
            ]
        }),
        GridModule
    ]
})
  class DmTypeHistoryModule { }
  
  export { DmTypeHistoryModule };