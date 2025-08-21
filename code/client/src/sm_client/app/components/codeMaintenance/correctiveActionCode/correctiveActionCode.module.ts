import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CorrectiveActionCode } from "./correctiveActionCode.component";
import { CorrectiveActionCodeQueryModule } from "./correctiveActionCodeQuery/correctiveActionCodeQuery.module";
import { CorrectiveActionCodeListModule } from "./correctiveActionCodeList/correctiveActionCodeList.module";
import { CorrectiveActionCodeFormViewModule } from './correctiveActionCodeFormView/correctiveActionCodeFormView.module';

@NgModule({
  imports: [
      CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        CorrectiveActionCodeQueryModule,CorrectiveActionCodeListModule,
      CorrectiveActionCodeFormViewModule],
  declarations: [ CorrectiveActionCode ],
  
})
class CorrectiveActionCodeModule { }
 
export { CorrectiveActionCodeModule };