import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {CustomerMasterGeneralState} from "./customerMasterGeneral.state";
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
        UIRouterModule.forChild({
            states: [
                CustomerMasterGeneralState
            ]
        }),
        CustomerFindFormModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [CustomerMasterGeneral]
})
class CustomerMasterGeneralModule {
}

export {CustomerMasterGeneralModule};