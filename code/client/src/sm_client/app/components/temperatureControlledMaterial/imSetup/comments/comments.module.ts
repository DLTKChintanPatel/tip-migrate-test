import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {commentsState} from './comments.state';
import {Comments} from './comments.component';
import {TipAttributeDirectivesModule} from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import {TipAttachmentBarModule} from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                commentsState
            ]
        }),
        DxHtmlEditorModule,
        TipAttachmentBarModule,
    ],
    declarations: [Comments]
})
class CommentsModule {
}

export {CommentsModule};
