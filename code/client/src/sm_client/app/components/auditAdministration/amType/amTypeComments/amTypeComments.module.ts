import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from './../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amTypeCommentsState } from "./amTypeComments.state";
import { AmTypeCommentsComponent } from "./amTypeComments.component";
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
                amTypeCommentsState
            ]
        }),
    ],
    declarations: [AmTypeCommentsComponent],
})
class AmTypeCommentsModule {};
export { AmTypeCommentsModule };