import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { chLetterTypeListState } from "./chLetterTypeList.state";
import { ChLetterTypeList } from "./chLetterTypeList.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                chLetterTypeListState
            ]
        })
    ],
    declarations: [ ChLetterTypeList ]
})

export class ChLetterTypeListModule {};