import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {globalProductParametersPasswordRequirementsState} from "./globalProductParametersPasswordRequirements.state";
import {
    GlobalProductParametersPasswordRequirementsComponent
} from "./globalProductParametersPasswordRequirements.component";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {
    TipAttributeDirectivesModule
} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                globalProductParametersPasswordRequirementsState
            ]
        }),
        TipAttributeDirectivesModule,
    ],
    declarations: [GlobalProductParametersPasswordRequirementsComponent]
})
class GlobalProductParametersPasswordRequirementsModule {
}

export {GlobalProductParametersPasswordRequirementsModule};