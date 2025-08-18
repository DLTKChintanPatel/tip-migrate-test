import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import {GlobalProductParametersCompanySetupComponent} from "./globalProductParametersCompanySetup.component";
// MIGRATION: State files will be converted to Angular Router routes
// import {globalProductParametersCompanySetupState} from "./globalProductParametersCompanySetup.state";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {
    TipAttributeDirectivesModule
} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {GridModule} from "../../../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipAttributeDirectivesModule,
        GridModule,
    ],
    declarations: [GlobalProductParametersCompanySetupComponent]
})
class GlobalProductParametersCompanySetupModule {
}

export {GlobalProductParametersCompanySetupModule};