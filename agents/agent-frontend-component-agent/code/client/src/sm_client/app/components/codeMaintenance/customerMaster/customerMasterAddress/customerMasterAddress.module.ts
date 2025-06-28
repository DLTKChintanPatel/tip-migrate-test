import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {CustomerMasterAddressState} from "./customerMasterAddress.state";
import {CustomerMasterAddress} from "./customerMasterAddress.component";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        UIRouterModule.forChild({
            states: [
                CustomerMasterAddressState
            ]
        }),
        TipAttributeDirectivesModule,
    ],
    declarations: [CustomerMasterAddress]
})
class CustomerMasterAddressModule {
}

export {CustomerMasterAddressModule};