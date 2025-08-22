import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {CustomerMasterGeneralState} from [state file];
import {CustomerMasterGeneral} from "./customerMasterGeneral.component";
import {CustomerFindFormModule} from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {CommonModule} from "@angular/common";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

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
        CustomerMasterGeneral
    ],
})
class CustomerMasterGeneralModule {
}

export {CustomerMasterGeneralModule};