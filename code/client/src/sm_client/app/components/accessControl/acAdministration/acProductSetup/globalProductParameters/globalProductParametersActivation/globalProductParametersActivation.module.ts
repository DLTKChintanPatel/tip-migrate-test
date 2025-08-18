import {FormsModule} from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {NgModule} from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import {globalProductParametersActivationState} from './globalProductParametersActivation.state';
import {GlobalProductParametersActivationComponent} from './globalProductParametersActivation.component';
import {CommonModule} from "@angular/common";
import {LoginIdFindFormModule} from "../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import {
    TipAttributeDirectivesModule
} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LoginIdFindFormModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [GlobalProductParametersActivationComponent]
})
class GlobalProductParametersActivationModule {
}

export {GlobalProductParametersActivationModule};
