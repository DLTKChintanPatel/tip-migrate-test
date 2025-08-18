import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { GtCertificationLetter }  from './gtCertificationLetter.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { gtCertificationLetterState } from ...;

@NgModule({
  imports: [
    CommonModule,
    BrowserModule,
    FormsModule,
    TipAttributeDirectivesModule,
    TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ GtCertificationLetter ],
  
})
class GtCertificationLetterModule { }

export { GtCertificationLetterModule };
