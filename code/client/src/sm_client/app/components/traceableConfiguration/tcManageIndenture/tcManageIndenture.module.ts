import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TcManageIndentureComponent } from "./tcManageIndenture.component";
import { tcManageIndentureState } from "./tcManageIndenture.state";
import { TcManageIndentureEventHistoryModule } from "./tcManageIndentureEventHistory/tcManageIndentureEventHistory.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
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