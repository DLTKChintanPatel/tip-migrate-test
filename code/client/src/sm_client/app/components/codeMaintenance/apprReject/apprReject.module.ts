import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ApprReject } from "./apprReject.component";
import { ApprRejectState} from './apprReject.state';
import { ApprRejectFormViewModule } from "../apprReject/apprRejectFormView/apprRejectFormView.module";
import { ApprRejectListModule } from "../apprReject/apprRejectList/apprRejectList.module";
import { ApprRejectQueryModule } from "../apprReject/apprRejectQuery/apprRejectQuery.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ApprRejectState
      ]
    }),
    ApprRejectFormViewModule,
    ApprRejectListModule,
    ApprRejectQueryModule
  ],
  declarations: [ ApprReject ],
  entryComponents: []
})
class ApprRejectModule { }

export { ApprRejectModule };