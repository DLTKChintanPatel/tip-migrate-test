import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import {sfeTcManageIndentureState} from "./sfeTcManageIndenture.state";
import {DxCheckBoxModule} from "devextreme-angular";
import {TipTreeListModule} from "../../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import {TipConditionFormatModule} from "../../../tipBasicComponents/tip-condition-format/tip-condition-format.module";
import {TipDownloadFileModule} from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import {TipNodeViewModule} from "../../../tipBasicComponents/tip-node-view/tip-node-view.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        TipTreeListModule,
        TipConditionFormatModule,
        TipDownloadFileModule,
        TipNodeViewModule,
        UIRouterModule.forChild({
          states: [
              sfeTcManageIndentureState
          ]
        }),
    ],
})
export class SfeTcManageIndentureModule {}