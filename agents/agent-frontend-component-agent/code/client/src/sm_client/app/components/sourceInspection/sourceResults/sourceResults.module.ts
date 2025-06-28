

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SourceResultsComponent } from "./sourceResults.component";
import { sourceResultsnState } from "./sourceResults.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        ReassigneeFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        UIRouterModule.forChild({
            states: [
                sourceResultsnState
            ]
        }),
    ],
    declarations: [ SourceResultsComponent ]
})

export class SourceResultsModule {};