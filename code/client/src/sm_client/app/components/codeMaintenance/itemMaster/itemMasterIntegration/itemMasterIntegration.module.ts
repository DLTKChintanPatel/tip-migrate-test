import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {ItemMasterIntegrationState} from "./itemMasterIntegration.state";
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        CountryCodeFindFormModule,LocationFindFormModule,
        DesignAuthorityFindFormModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [ItemMasterIntegration]
})
class ItemMasterIntegrationModule {
}

export {ItemMasterIntegrationModule};