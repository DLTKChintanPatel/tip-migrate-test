import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";
import { CommonModule } from '@angular/common';
import { IpLotCertificationLetter } from './ipLotCertificationLetter.component';
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from '@uirouter/angular';
// MIGRATION: State files will be converted to Angular Router routes
// import { ipLotCertificationLetterState } from ...;
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipDownloadFileModule } from '../../../tipBasicComponents/tip-download-file/tip-download-file.module';



@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [IpLotCertificationLetter]

})
class IpLotCertificationLetterModule { }
export { IpLotCertificationLetterModule }