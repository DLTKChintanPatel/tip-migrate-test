import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {CustomerMasterAddressState} from "./customerMasterAddress.state";
import {CustomerMasterAddress} from "./customerMasterAddress.component";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [CustomerMasterAddress]
})
class CustomerMasterAddressModule {
}

export {CustomerMasterAddressModule};