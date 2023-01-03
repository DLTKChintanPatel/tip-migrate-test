import { CommonModule } from "@angular/common";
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
    TipDownloadFileModule,
    ReceiverFindFormModule,
    UIRouterModule.forChild({
      states: [
        riLotCertificationLetterState
      ]
    }),
  ],
  declarations: [ RiLotCertificationLetter ],
  entryComponents: []
})
class RiLotCertificationLetterModule { }

export { RiLotCertificationLetterModule };
