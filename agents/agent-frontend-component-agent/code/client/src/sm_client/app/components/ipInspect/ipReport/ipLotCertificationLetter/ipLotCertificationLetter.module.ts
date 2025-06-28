import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IpLotCertificationLetter } from './ipLotCertificationLetter.component';
import { UIRouterModule } from '@uirouter/angular';
import { ipLotCertificationLetterState } from './ipLotCertificationLetter.state';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipDownloadFileModule } from '../../../tipBasicComponents/tip-download-file/tip-download-file.module';



@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ipLotCertificationLetterState
      ]
    }),
  ],
  declarations: [IpLotCertificationLetter]

})
class IpLotCertificationLetterModule { }
export { IpLotCertificationLetterModule }