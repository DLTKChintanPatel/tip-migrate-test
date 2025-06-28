import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { ReceiverFindFormModule } from "../../../common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { RiLotCertificationLetter }  from './riLotCertificationLetter.component';
import { riLotCertificationLetterState } from './riLotCertificationLetter.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipDownloadFileModule,
    ReceiverFindFormModule,
    UIRouterModule.forChild({
      states: [
        riLotCertificationLetterState
      ]
    }),
  ],
  declarations: [ RiLotCertificationLetter ],
  
})
class RiLotCertificationLetterModule { }

export { RiLotCertificationLetterModule };
