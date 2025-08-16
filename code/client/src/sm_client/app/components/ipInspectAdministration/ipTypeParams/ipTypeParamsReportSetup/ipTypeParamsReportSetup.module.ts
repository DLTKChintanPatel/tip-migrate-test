import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { IpTypeParamsReportSetup }  from './ipTypeParamsReportSetup.component';
import { ipTypeParamsReportSetupState } from './ipTypeParamsReportSetup.state';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsReportSetupState
      ]
    }),
  ],
  declarations: [ IpTypeParamsReportSetup ],
  
})
class IpTypeParamsReportSetupModule { }

export { IpTypeParamsReportSetupModule };
