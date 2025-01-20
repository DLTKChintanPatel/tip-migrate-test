import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { chLetterTypeIntroductionState } from "./chLetterTypeIntroduction.state";
import { ChLetterTypeIntroduction } from "./chLetterTypeIntroduction.component";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
            states: [
                chLetterTypeIntroductionState
            ]
        })
    ],
    declarations: [ ChLetterTypeIntroduction ]
})

export class ChLetterTypeIntroductionModule {};