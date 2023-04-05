import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { SfeTcManageIndentureModule } from "./sfeTcManageIndenture/sfeTcManageIndenture.module";
import { UIRouterModule } from "@uirouter/angular";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { SfeTcDetailModule } from "./sfeTcDetail/sfeTcDetail.module";
import { SfeTcListModule } from "./sfeTcList/sfeTcList.module";
import { SfeTcMassDataEntryModule } from "./sfeTcMassDataEntry/sfeTcMassDataEntry.module";
import { sfeTraceableConfigurationState } from "./sfeTraceableConfiguration.state";
import { SfeTcDeviceApprovalModule } from "./sfeDeviceApproval/sfeDeviceApproval.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        SfeTcManageIndentureModule,
        TipDownloadFileModule,
        SfeTcMassDataEntryModule,
        SfeTcListModule,
        SfeTcDetailModule,
        SfeTcDeviceApprovalModule,
        UIRouterModule.forChild({
          states: [
            sfeTraceableConfigurationState
          ]
        }),
    ],
})
export class SfeTraceableConfigurationModule {}