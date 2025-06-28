import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TmSetupComments } from "./tmSetupComments.component";
import { tmSetupCommentsState } from "./tmSetupComments.state";
import { TipAttachmentBarModule } from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule } from "devextreme-angular";


@NgModule({
    declarations: [TmSetupComments],
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                tmSetupCommentsState
            ]
        }),
        TipAttachmentBarModule,
        DxHtmlEditorModule,
    ]
})

export class TmSetupCommentsModule {};