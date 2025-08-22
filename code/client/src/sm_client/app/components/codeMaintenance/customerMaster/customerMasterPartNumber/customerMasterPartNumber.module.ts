import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {FormsModule} from "@angular/forms";
import {CustomerMasterPartNumber} from "./customerMasterPartNumber.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {CustomerMasterPartNumberState} from [state file];
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {PartNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {PartFamilyFindFormModule} from "src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.module";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        PartNumberFindFormModule,
        PartFamilyFindFormModule,
        TipAttributeDirectivesModule,
        CustomerMasterPartNumber
    ],
})
class CustomerMasterPartNumberModule {
}

export {CustomerMasterPartNumberModule};