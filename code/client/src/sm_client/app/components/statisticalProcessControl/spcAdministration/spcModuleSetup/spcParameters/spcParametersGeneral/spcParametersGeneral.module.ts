import {FormsModule} from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {NgModule} from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";// MIGRATION: UI-Router state disabled during Angular Router migration
// import {spcParametersGeneralState} from './spcParametersGeneral.state';
import {SpcParametersGeneral} from './spcParametersGeneral.component';
import {
    TipAttributeDirectivesModule
} from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SpcParametersGeneral]
})
class SpcParametersGeneralModule {
}

export {SpcParametersGeneralModule};
