import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {globalProductParametersCommentState} from './globalProductParametersComment.state';
import {GlobalProductParametersCommentComponent} from './globalProductParametersComment.component';
import {CommonModule} from "@angular/common";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipAttachmentBarModule} from "../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                globalProductParametersCommentState
            ]
        }),
        DxHtmlEditorModule,
        TipAttachmentBarModule
    ],
    declarations: [GlobalProductParametersCommentComponent]
})
class GlobalProductParametersCommentModule {
}

export {GlobalProductParametersCommentModule};
