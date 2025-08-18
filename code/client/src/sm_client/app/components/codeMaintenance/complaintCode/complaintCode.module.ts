import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";

import {ComplaintCodeQueryModule} from './complaintCodeQuery/complaintCodeQuery.module';
import {ComplaintCodeListModule} from "./complaintCodeList/complaintCodeList.module";
import {ComplaintCodeFormViewModule} from "./complaintCodeFormView/complaintCodeFormView.module";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {complaintCodeState} from "./complaintCode.state";
import {ComplaintCode} from "./complaintCode.component";
@NgModule({
  imports: [
      CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        ComplaintCodeQueryModule,ComplaintCodeListModule,
      ComplaintCodeFormViewModule
  ],
    declarations: [ComplaintCode],
    
})
class ComplaintCodeModule { }
 
export { ComplaintCodeModule };
