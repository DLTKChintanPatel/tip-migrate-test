import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { chLetterTypeGeneralState } from "./chLetterTypeGeneral.state";
import { ChLetterTypeGeneral } from "./chLetterTypeGeneral.component";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [
        FormsModule,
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