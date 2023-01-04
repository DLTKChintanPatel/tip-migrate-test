import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {fracasFormViewState} from "./fracasFormView.state";
import {FracasFormView} from "./fracasFormView.component";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                fracasFormViewState
            ]
        }),
    ],
    declarations: [FracasFormView]
})
class FracasFormViewModule { }

export { FracasFormViewModule };