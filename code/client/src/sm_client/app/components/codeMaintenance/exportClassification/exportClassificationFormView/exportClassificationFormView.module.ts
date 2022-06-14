import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {exportClassificationFormViewState} from "./exportClassificationFormView.state";
import {ExportClassificationFormView} from "./exportClassificationFormView.component";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                exportClassificationFormViewState
            ]
        }),
    ],
    declarations: [ExportClassificationFormView]
})
class ExportClassificationFormViewModule { }

export { ExportClassificationFormViewModule };