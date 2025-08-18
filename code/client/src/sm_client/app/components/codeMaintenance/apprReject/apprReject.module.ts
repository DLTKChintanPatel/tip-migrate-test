import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { ApprReject } from "./apprReject.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import { ApprRejectState} from './apprReject.state';
import { ApprRejectFormViewModule } from "./apprRejectFormView/apprRejectFormView.module";
import { ApprRejectListModule } from "./apprRejectList/apprRejectList.module";
import { ApprRejectQueryModule } from "./apprRejectQuery/apprRejectQuery.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        ApprRejectFormViewModule,ApprRejectListModule,
    ApprRejectQueryModule
  ],
  declarations: [ ApprReject ],
  
})
class ApprRejectModule { }

export { ApprRejectModule };