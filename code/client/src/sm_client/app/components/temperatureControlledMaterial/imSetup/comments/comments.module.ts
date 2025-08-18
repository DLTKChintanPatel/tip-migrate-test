import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {commentsState} from './comments.state';
import { RouterModule } from "@angular/router";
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
        // MIGRATION: UI-Router state disabled during Angular Router migration
        // UIRouterModule.forChild({ states: [commentsState] }),
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        DxHtmlEditorModule,
        TipAttachmentBarModule,
    ],
    declarations: [Comments]
})
class CommentsModule {
}

export {CommentsModule};
