import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { chLetterTypeGeneralState } from "./chLetterTypeGeneral.state";
import { ChLetterTypeGeneral } from "./chLetterTypeGeneral.component";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                chLetterTypeGeneralState
            ]
        })
    ],
    declarations: [ ChLetterTypeGeneral ]
})

export class ChLetterTypeGeneralModule {};