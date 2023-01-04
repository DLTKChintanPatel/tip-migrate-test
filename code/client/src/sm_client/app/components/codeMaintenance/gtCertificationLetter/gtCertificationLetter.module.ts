import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { GtCertificationLetter }  from './gtCertificationLetter.component';
import { gtCertificationLetterState } from './gtCertificationLetter.state';

@NgModule({
  imports: [
    CommonModule,
    BrowserModule,
    FormsModule,
    TipAttributeDirectivesModule,
    TipDownloadFileModule,
    UIRouterModule.forChild({
      states: [
        gtCertificationLetterState
      ]
    })
  ],
  declarations: [ GtCertificationLetter ],
  entryComponents: []
})
class GtCertificationLetterModule { }

export { GtCertificationLetterModule };
