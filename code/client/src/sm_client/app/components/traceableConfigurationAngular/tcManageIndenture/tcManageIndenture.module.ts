import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TcManageIndentureComponent } from "./tcManageIndenture.component";
import { tcManageIndentureState } from "./tcManageIndenture.state";
import { TcManageIndentureEventHistoryModule } from "./tcManageIndentureEventHistory/tcManageIndentureEventHistory.module";
import { TipTreeListModule } from "../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { TipConditionFormatModule } from "../../tipBasicComponents/tip-condition-format/tip-condition-format.module";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        TipTreeListModule,
        TipConditionFormatModule,
        TcManageIndentureEventHistoryModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureState
            ]
        }),
    ],
    declarations: [ TcManageIndentureComponent ],
    entryComponents: []
})

export class TcManageIndentureModule {}