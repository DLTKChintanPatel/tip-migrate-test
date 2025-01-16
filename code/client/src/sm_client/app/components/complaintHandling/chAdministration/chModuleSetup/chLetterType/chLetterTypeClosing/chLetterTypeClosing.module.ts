import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { chLetterTypeClosingState } from "./chLetterTypeClosing.state";
import { ChLetterTypeClosing } from "./chLetterTypeClosing.component";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";


@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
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