import {FormsModule} from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {NgModule} from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";// MIGRATION: UI-Router state disabled during Angular Router migration
// import {spcParametersControlState} from './spcParametersControl.state';
import {SpcParametersControl} from './spcParametersControl.component';
import {
    TipAttributeDirectivesModule
} from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {CommonModule} from "@angular/common";
import {LoginIdFindFormModule} from "../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LoginIdFindFormModule,
    ],
    declarations: [SpcParametersControl]
})
class SpcParametersControlModule {
}

export {SpcParametersControlModule};
