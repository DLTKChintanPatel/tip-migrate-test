import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupComments }  from './ncTypeSetupComments.component';
import { ncTypeSetupCommentsState } from '././ncTypeSetupComments.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupCommentsState
      ]
    }),
  ],
  declarations: [ NcTypeSetupComments ],
  entryComponents: []
})
class NcTypeSetupCommentsModule { }

export { NcTypeSetupCommentsModule };
