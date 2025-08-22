import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import {GlobalProductParametersCompanySetupComponent} from "./globalProductParametersCompanySetup.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        TipAttributeDirectivesModule,
        GridModule,
        GlobalProductParametersCompanySetupComponent
    ],
})
class GlobalProductParametersCompanySetupModule {
}

export {GlobalProductParametersCompanySetupModule};