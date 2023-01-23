import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {spcParametersControlState} from './spcParametersControl.state';
import {SpcParametersControl} from './spcParametersControl.component';
import {
    TipAttributeDirectivesModule
} from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {CommonModule} from "@angular/common";
import {LoginIdFindFormModule} from "../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                spcParametersControlState
            ]
        }),
        LoginIdFindFormModule,
    ],
    declarations: [SpcParametersControl]
})
class SpcParametersControlModule {
}

export {SpcParametersControlModule};
