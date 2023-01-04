import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { chLetterTypeGeneralState } from "./chLetterTypeGeneral.state";
import { ChLetterTypeGeneral } from "./chLetterTypeGeneral.component";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                chLetterTypeGeneralState
            ]
        })
    ],
    declarations: [ ChLetterTypeGeneral ]
})

export class ChLetterTypeGeneralModule {};