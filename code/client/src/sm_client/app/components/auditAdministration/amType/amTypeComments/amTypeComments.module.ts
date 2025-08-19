import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from './../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { amTypeCommentsState } from ...;
import { AmTypeCommentsComponent } from "./amTypeComments.component";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [AmTypeCommentsComponent],
})
class AmTypeCommentsModule {};
