import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";

import {ComplaintCodeQueryModule} from './complaintCodeQuery/complaintCodeQuery.module';
import {ComplaintCodeListModule} from "./complaintCodeList/complaintCodeList.module";
import {ComplaintCodeFormViewModule} from "./complaintCodeFormView/complaintCodeFormView.module";
import {complaintCodeState} from "./complaintCode.state";
import {ComplaintCode} from "./complaintCode.component";
@NgModule({
  imports: [
      CommonModule,
      UIRouterModule.forChild({
        states: [
            complaintCodeState
        ]
      }),
      ComplaintCodeQueryModule,
      ComplaintCodeListModule,
      ComplaintCodeFormViewModule
  ],
    declarations: [ComplaintCode],
    entryComponents: [],
})
class ComplaintCodeModule { }
 
export { ComplaintCodeModule };
