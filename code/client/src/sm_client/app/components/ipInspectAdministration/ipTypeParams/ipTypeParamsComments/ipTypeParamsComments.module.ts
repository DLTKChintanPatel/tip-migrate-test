import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { IpTypeParamsComments }  from './ipTypeParamsComments.component';
import { ipTypeParamsCommentsState } from './ipTypeParamsComments.state';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsCommentsState
      ]
    }),
  ],
  declarations: [ IpTypeParamsComments ],
  
})
class IpTypeParamsCommentsModule { }

export { IpTypeParamsCommentsModule };
