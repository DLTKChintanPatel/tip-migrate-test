import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { SfeTcManageIndentureModule } from "./sfeTcManageIndenture/sfeTcManageIndenture.module";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { SfeTcDetailModule } from "./sfeTcDetail/sfeTcDetail.module";
import { SfeTcListModule } from "./sfeTcList/sfeTcList.module";
import { SfeTcMassDataEntryModule } from "./sfeTcMassDataEntry/sfeTcMassDataEntry.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeTraceableConfigurationState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
