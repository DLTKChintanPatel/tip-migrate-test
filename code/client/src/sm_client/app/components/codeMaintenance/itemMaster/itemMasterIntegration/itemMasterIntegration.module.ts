import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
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
// import {ItemMasterIntegrationState} from [state file];
import {ItemMasterIntegration} from "./itemMasterIntegration.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CountryCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module';
import { LocationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module';
import { DesignAuthorityFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/designAuthorityFindForm/designAuthorityFindForm.module';
@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        CountryCodeFindFormModule,LocationFindFormModule,
        DesignAuthorityFindFormModule,
        TipAttributeDirectivesModule],
    declarations: [ItemMasterIntegration],})
class ItemMasterIntegrationModule {
}

export {ItemMasterIntegrationModule};