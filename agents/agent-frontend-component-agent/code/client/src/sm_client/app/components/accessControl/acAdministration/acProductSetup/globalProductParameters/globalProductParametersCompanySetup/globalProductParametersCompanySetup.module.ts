import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {UIRouterModule} from "@uirouter/angular";
import {GlobalProductParametersCompanySetupComponent} from "./globalProductParametersCompanySetup.component";
import {globalProductParametersCompanySetupState} from "./globalProductParametersCompanySetup.state";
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
        UIRouterModule.forChild({
            states: [
                globalProductParametersCompanySetupState
            ]
        }),
        TipAttributeDirectivesModule,
        GridModule,
    ],
    declarations: [GlobalProductParametersCompanySetupComponent]
})
class GlobalProductParametersCompanySetupModule {
}

export {GlobalProductParametersCompanySetupModule};