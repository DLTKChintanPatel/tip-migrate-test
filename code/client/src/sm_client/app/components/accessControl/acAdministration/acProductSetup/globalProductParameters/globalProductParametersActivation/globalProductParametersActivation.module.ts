import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {globalProductParametersActivationState} from './globalProductParametersActivation.state';
import {GlobalProductParametersActivationComponent} from './globalProductParametersActivation.component';
import {CommonModule} from "@angular/common";
import {LoginIdFindFormModule} from "../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import {
    TipAttributeDirectivesModule
} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                globalProductParametersActivationState
            ]
        }),
        LoginIdFindFormModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [GlobalProductParametersActivationComponent]
})
class GlobalProductParametersActivationModule {
}

export {GlobalProductParametersActivationModule};
