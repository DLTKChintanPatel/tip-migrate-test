import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { ChLetter } from "./chLetter.component";
import { chLetterState } from "./chLetter.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    LoginIdFindFormModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chLetterState,
      ]
    }),
  
  ],
  declarations: [ ChLetter],
  entryComponents: []
})
class ChLetterModule { }

export { ChLetterModule };