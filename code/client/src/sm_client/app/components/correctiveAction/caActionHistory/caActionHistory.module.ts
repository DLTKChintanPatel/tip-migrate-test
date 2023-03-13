import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericHistoryModule } from "../../tipTypeParameterComponents/genericHistory/genericHistory.module";
import { CaActionHistoryComponent } from "./caActionHistory.component";
import { CaActionHistoryState } from "./caActionHistory.state";

@NgModule({
    imports: [
        CommonModule,
        GenericHistoryModule,
        UIRouterModule.forChild({
          states: [
            CaActionHistoryState
          ]
        }),
    ],
    declarations: [
        CaActionHistoryComponent
    ],
    exports: [
        CaActionHistoryComponent
    ]
})
export class CaActionHistoryModule {}