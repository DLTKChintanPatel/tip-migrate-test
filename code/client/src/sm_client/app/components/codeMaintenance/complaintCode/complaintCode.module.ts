import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {ComplaintCodeQueryModule} from './complaintCodeQuery/complaintCodeQuery.module';
import {ComplaintCodeListModule} from "./complaintCodeList/complaintCodeList.module";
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

        ComplaintCodeQueryModule,ComplaintCodeListModule,
      ComplaintCodeFormViewModule
    ],
    declarations: [ComplaintCode],
    
})
class ComplaintCodeModule { }
 
export { ComplaintCodeModule };
