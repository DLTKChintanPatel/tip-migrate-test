import { TipAttachmentBarModule } from './../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeCommentsState } from "./fmeTypeComments.state";
import { FmeTypeCommentsComponent } from "./fmeTypeComments.component";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                fmeTypeCommentsState
            ]
        }),
    ],
    declarations: [FmeTypeCommentsComponent],
})
class FmeTypeCommentsModule {};
export { FmeTypeCommentsModule };