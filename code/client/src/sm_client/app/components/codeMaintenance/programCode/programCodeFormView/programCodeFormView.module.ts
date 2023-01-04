import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {ProgramCodeFormView} from "./programCodeFormView.component";
import {programCodeFormViewState} from "./programCodeFormView.state";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                programCodeFormViewState
            ]
        }),
    ],
    declarations: [ProgramCodeFormView]
})
class ProgramCodeFormViewModule { }

export { ProgramCodeFormViewModule };