import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { IpTypeParamsComments }  from './ipTypeParamsComments.component';
import { ipTypeParamsCommentsState } from './ipTypeParamsComments.state';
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
        ipTypeParamsCommentsState
      ]
    }),
  ],
  declarations: [ IpTypeParamsComments ],
  entryComponents: []
})
class IpTypeParamsCommentsModule { }

export { IpTypeParamsCommentsModule };
