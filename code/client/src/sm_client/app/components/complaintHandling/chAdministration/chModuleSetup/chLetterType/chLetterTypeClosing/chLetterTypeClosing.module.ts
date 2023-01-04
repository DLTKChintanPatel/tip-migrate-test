import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { chLetterTypeClosingState } from "./chLetterTypeClosing.state";
import { ChLetterTypeClosing } from "./chLetterTypeClosing.component";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";


@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
            states: [
                chLetterTypeClosingState
            ]
        })
    ],
    declarations: [ ChLetterTypeClosing ]
})

export class ChLetterTypeClosingModule {};