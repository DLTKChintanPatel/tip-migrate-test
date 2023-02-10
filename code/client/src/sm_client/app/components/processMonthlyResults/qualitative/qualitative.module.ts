import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {Qualitative} from "./qualitative.component";
import {QualitativeState} from "./qualitative.state";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                QualitativeState
            ]
        }),
    ],
    declarations: [Qualitative]
})
class QualitativeModule {
}

export {QualitativeModule};