import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { apqTypeCommentsState } from './apqTypeComments.state';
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
    UIRouterModule.forChild({
      states: [
        apqTypeCommentsState
      ]
    }),
  ],
  declarations: [ApqTypeComments]
})
class ApqTypeCommentsModule { }

export { ApqTypeCommentsModule };
