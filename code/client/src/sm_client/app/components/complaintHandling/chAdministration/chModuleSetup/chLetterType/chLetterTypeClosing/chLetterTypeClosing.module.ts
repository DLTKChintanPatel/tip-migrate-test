import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { chLetterTypeClosingState } from "./chLetterTypeClosing.state";
import { ChLetterTypeClosing } from "./chLetterTypeClosing.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                chLetterTypeClosingState
            ]
        })
    ],
    declarations: [ ChLetterTypeClosing ]
})

export class ChLetterTypeClosingModule {};