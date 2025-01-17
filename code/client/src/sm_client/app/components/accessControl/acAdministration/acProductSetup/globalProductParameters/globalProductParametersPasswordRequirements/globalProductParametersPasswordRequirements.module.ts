import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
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
		TipTrimSpaceModule,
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