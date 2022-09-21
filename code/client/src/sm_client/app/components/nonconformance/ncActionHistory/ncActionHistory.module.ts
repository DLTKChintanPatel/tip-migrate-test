import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { NcActionHistoryComponent } from "./ncActionHistory.component";
import { NcActionHistoryState } from "./ncActionHistory.state";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { GenericHistoryModule } from "../../tipTypeParameterComponents/genericHistory/genericHistory.module";

@NgModule({
    imports: [
        CommonModule,
        GenericHistoryModule,
        UIRouterModule.forChild({
          states: [
            NcActionHistoryState
          ]
        }),
    ],
    declarations: [
        NcActionHistoryComponent
    ],
    exports: [
        NcActionHistoryComponent
    ]
})
export class NcActionHistoryModule {}