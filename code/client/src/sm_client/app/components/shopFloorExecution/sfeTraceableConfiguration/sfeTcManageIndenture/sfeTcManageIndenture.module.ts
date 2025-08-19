import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import {sfeTcManageIndentureState} from "./sfeTcManageIndenture.state";
import {DxCheckBoxModule} from "devextreme-angular";
import {TipTreeListModule} from "../../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import {TipConditionFormatModule} from "../../../tipBasicComponents/tip-condition-format/tip-condition-format.module";
import {TipDownloadFileModule} from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import {TipNodeViewModule} from "../../../tipBasicComponents/tip-node-view/tip-node-view.module";
import {SfeTcManageIndentureConfigModule} from "./sfeTcManageIndentureConfig/sfeTcManageIndentureConfig.module";
import {SfeTcManageIndentureIpModule} from "./sfeTcManageIndentureIp/sfeTcManageIndentureIp.module";
import {SfeTcManageIndentureNcModule} from "./sfeTcManageIndentureNc/sfeTcManageIndentureNc.module";
import {SfeTcManageIndentureRiModule} from "./sfeTcManageIndentureRi/sfeTcManageIndentureRi.module";
import {SfeTcManageIndentureRoutingModule} from "./sfeTcManageIndentureRouting/sfeTcManageIndentureRouting.module";
import {SfeTcManageIndentureTiModule} from "./sfeTcManageIndentureTi/sfeTcManageIndentureTi.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        TipTreeListModule,
        TipConditionFormatModule,
        TipDownloadFileModule,
        TipNodeViewModule,
        SfeTcManageIndentureConfigModule,
        SfeTcManageIndentureIpModule,
        SfeTcManageIndentureNcModule,
        SfeTcManageIndentureRiModule,
        SfeTcManageIndentureRoutingModule,
        SfeTcManageIndentureTiModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
