import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {ComplaintcodequeryModule} from './complaintCodeQuery/complaintCodeQuery.module';
import {ComplaintcodelistModule} from "./complaintCodeList/complaintCodeList.module";
import {ComplaintCodeFormViewModule} from "./complaintCodeFormView/complaintCodeFormView.module";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {complaintCodeState} from [state file];
import {ComplaintCode} from './complaintCode.component';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ComplaintcodequeryModule, ComplaintcodelistModule,
        ComplaintCodeFormViewModule,
        ComplaintCode
    ],
})
class ComplaintCodeModule { }
 
export { ComplaintCodeModule };
