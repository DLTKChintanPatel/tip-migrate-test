import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ApprReject } from "./apprReject.component";
import { ApprRejectState} from './apprReject.state';
import { ApprRejectFormViewModule } from "./apprRejectFormView/apprRejectFormView.module";
import { ApprRejectListModule } from "./apprRejectList/apprRejectList.module";
import { ApprRejectQueryModule } from "./apprRejectQuery/apprRejectQuery.module";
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