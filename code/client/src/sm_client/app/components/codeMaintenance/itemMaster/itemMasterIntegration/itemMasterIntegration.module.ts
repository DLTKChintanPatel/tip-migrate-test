import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterIntegrationState} from "./itemMasterIntegration.state";
import {ItemMasterIntegration} from "./itemMasterIntegration.component";
import {
    CountryCodeFindFormModule
} from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";
import {LocationFindFormModule} from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import {
    DesignAuthorityFindFormModule
} from "../../../common/findFormAngular/designAuthorityFindForm/designAuthorityFindForm.module";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                ItemMasterIntegrationState
            ]
        }),
        CountryCodeFindFormModule,
        LocationFindFormModule,
        DesignAuthorityFindFormModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [ItemMasterIntegration]
})
class ItemMasterIntegrationModule {
}

export {ItemMasterIntegrationModule};