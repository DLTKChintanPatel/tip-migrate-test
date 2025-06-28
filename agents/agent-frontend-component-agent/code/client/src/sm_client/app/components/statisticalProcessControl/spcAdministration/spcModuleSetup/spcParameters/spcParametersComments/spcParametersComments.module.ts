import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {spcParametersCommentsState} from './spcParametersComments.state';
import {SpcParametersComments} from './spcParametersComments.component';
import {
    TipAttributeDirectivesModule
} from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import {TipAttachmentBarModule} from "../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                spcParametersCommentsState
            ]
        }),
        DxHtmlEditorModule,
        TipAttachmentBarModule,
    ],
    declarations: [SpcParametersComments]
})
class SpcParametersCommentsModule {
}

export {SpcParametersCommentsModule};
