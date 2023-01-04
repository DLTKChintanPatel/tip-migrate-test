import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { correctiveActionCodeState } from "./correctiveActionCode.state";
import { CorrectiveActionCode } from "./correctiveActionCode.component";
import { CorrectiveActionCodeQueryModule } from "./correctiveActionCodeQuery/correctiveActionCodeQuery.module";
import { CorrectiveActionCodeListModule } from "./correctiveActionCodeList/correctiveActionCodeList.module";
import { CorrectiveActionCodeFormViewModule } from "./correctiveActionCodeFormView/correctiveActionCodeFormView.module";

@NgModule({
  imports: [
      CommonModule,
       UIRouterModule.forChild({
          states: [
            correctiveActionCodeState
          ]
      }),
      CorrectiveActionCodeQueryModule,
      CorrectiveActionCodeListModule,
      CorrectiveActionCodeFormViewModule,
  ],
  declarations: [ CorrectiveActionCode ],
  entryComponents: [],
})
class CorrectiveActionCodeModule { }
 
export { CorrectiveActionCodeModule };