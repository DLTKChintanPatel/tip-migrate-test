import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SnParamsHistory } from "./snParamsHistory.component";
import { snParamsHistoryState } from "./snParamsHistory.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    declarations: [SnParamsHistory],
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
            states: [
                snParamsHistoryState
            ]
        }),
        GridModule
    ]
})
  class SnParamsHistoryModule { }
  
  export { SnParamsHistoryModule };