import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

// MIGRATION: State files will be converted to Angular Router routes
// import { apqTypeCommentsState } from ...;
import { ApqTypeComments } from './apqTypeComments.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ApqTypeComments]
})
class ApqTypeCommentsModule { }

export { ApqTypeCommentsModule };
