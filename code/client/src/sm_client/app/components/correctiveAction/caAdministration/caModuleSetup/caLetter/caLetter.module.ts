import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { CaLetter } from "./caLetter.component";
import { caLetterState } from "./caLetter.state";


@NgModule({
    imports:[
        FormsModule,
        DxHtmlEditorModule,
        UIRouterModule.forChild({
            states: [caLetterState]
        })
    ], 
    declarations: [
        CaLetter
    ],
})

class CaLetterModule { };
export { CaLetterModule };