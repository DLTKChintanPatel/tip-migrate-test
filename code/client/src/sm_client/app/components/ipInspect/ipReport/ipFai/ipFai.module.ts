import { NgModule } from '@angular/core';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from '@angular/common';
import { IpFai } from './ipFai.component';
import { UIRouterModule } from '@uirouter/angular';
import { ipFaiState } from './ipFai.state';
import { PartNumberFindFormModule } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { WorkOrderFindFormModule } from '../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { FormsModule } from '@angular/forms';
import { TipDateFieldModule } from '../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipDownloadFileModule } from '../../../tipBasicComponents/tip-download-file/tip-download-file.module';



@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    PartNumberFindFormModule,
    WorkOrderFindFormModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ipFaiState
      ]
    }),
  ],
  declarations: [IpFai]

})
class IpFaiModule { }
export { IpFaiModule }
