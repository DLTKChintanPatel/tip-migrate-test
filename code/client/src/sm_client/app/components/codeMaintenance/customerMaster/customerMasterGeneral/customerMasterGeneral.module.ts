import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {CustomerMasterGeneralState} from "./customerMasterGeneral.state";
import {CustomerMasterGeneral} from "./customerMasterGeneral.component";
import {CustomerFindFormModule} from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {CommonModule} from "@angular/common";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CustomerFindFormModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [CustomerMasterGeneral]
})
class CustomerMasterGeneralModule {
}

export {CustomerMasterGeneralModule};