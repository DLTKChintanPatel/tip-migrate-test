import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";// MIGRATION: UI-Router state disabled during Angular Router migration
// import {spcParametersCommentsState} from './spcParametersComments.state';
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
    ],
    declarations: [SpcParametersComments]
})
class SpcParametersCommentsModule {
}

export {SpcParametersCommentsModule};
