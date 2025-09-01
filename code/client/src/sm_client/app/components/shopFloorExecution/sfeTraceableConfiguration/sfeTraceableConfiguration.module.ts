import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { SfeTcManageIndentureModule } from "./sfeTcManageIndenture/sfeTcManageIndenture.module";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { SfeTcDetailModule } from "./sfeTcDetail/sfeTcDetail.module";
import { SfeTcListModule } from "./sfeTcList/sfeTcList.module";
import { SfeTcMassDataEntryModule } from "./sfeTcMassDataEntry/sfeTcMassDataEntry.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SfeDeviceApprovalModule } from './sfeDeviceApproval/sfeDeviceApproval.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        SfeTcManageIndentureModule,
        TipDownloadFileModule,
        SfeTcMassDataEntryModule,
        SfeTcListModule,
        SfeTcDetailModule,
        SfeDeviceApprovalModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    component: SfeTcManageIndentureModule
  }
])
    ]
})
export class SfeTraceableConfigurationModule {}
