import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { ApprReject } from "./apprReject.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import { ApprRejectState} from [state file];
import { ApprRejectFormViewModule } from "./apprRejectFormView/apprRejectFormView.module";
import { ApprRejectListModule } from "./apprRejectList/apprRejectList.module";
import { ApprRejectQueryModule } from './apprRejectQuery/apprRejectQuery.module';

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        ApprRejectFormViewModule,ApprRejectListModule,
    ApprRejectQueryModule
    ],
  declarations: [ ApprReject ],
  
})
class ApprRejectModule { }

export { ApprRejectModule };