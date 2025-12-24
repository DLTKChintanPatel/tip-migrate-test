import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CorrectiveActionCode } from "./correctiveActionCode.component";
import { CorrectiveactioncodequeryModule } from "./correctiveActionCodeQuery/correctiveActionCodeQuery.module";
import { CorrectiveactioncodelistModule } from "./correctiveActionCodeList/correctiveActionCodeList.module";
import { CorrectiveActionCodeFormViewModule } from './correctiveActionCodeFormView/correctiveActionCodeFormView.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        CorrectiveactioncodequeryModule, CorrectiveactioncodelistModule,
        CorrectiveActionCodeFormViewModule,
        CorrectiveActionCode
    ],
})
class CorrectiveActionCodeModule { }
 
export { CorrectiveActionCodeModule };