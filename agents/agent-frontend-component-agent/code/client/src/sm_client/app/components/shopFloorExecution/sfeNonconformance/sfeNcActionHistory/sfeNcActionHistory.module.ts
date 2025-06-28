import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GenericHistoryModule } from "../../../tipTypeParameterComponents/genericHistory/genericHistory.module";
import { sfeNcActionHistoryState } from "./sfeNcActionHistory.state";



@NgModule({
    imports: [
        CommonModule,
        GenericHistoryModule,
        UIRouterModule.forChild({
          states: [
            sfeNcActionHistoryState
          ]
        }),
    ],
})
export class SfeNcActionHistoryModule {}