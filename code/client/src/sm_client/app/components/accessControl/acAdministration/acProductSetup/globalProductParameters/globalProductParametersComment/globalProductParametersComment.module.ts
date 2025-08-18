import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import {globalProductParametersCommentState} from './globalProductParametersComment.state';
import {GlobalProductParametersCommentComponent} from './globalProductParametersComment.component';
import {CommonModule} from "@angular/common";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipAttachmentBarModule} from "../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule
    ],
    declarations: [GlobalProductParametersCommentComponent]
})
class GlobalProductParametersCommentModule {
}

export {GlobalProductParametersCommentModule};
