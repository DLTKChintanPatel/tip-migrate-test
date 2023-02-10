import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericHistoryModule } from "../../tipTypeParameterComponents/genericHistory/genericHistory.module";
import { ChActionHistoryComponent } from "./chActionHistory.component";
import { chActionHistoryState } from "./chActionHistory.state";

@NgModule({
    imports: [ 
        CommonModule,
        GenericHistoryModule,
        UIRouterModule.forChild({
            states: [
                chActionHistoryState
            ],
        }),
    ],
    declarations: [ChActionHistoryComponent]
})

export class ChActionHistoryModule {  }