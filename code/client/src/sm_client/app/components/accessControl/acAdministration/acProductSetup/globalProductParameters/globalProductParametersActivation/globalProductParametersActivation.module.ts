import {FormsModule} from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {GlobalProductParametersActivationComponent} from './globalProductParametersActivation.component';
import {CommonModule} from "@angular/common";
import {LoginIdFindFormModule} from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LoginIdFindFormModule,
        TipAttributeDirectivesModule,
        GlobalProductParametersActivationComponent
    ],
})
class GlobalProductParametersActivationModule {
}

export {GlobalProductParametersActivationModule};
