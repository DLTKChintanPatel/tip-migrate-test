import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import { CountryCodeFindFormModule } from '../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module';
import { PartNumberFindFormModule } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { TipPivotGridModule } from '../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module';
import { RouteCodeFindFormModule } from '../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module';
import { PartFamilyFindFormModule } from '../../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.module';
import { PartGroupFindFormModule } from '../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module';
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {ItemMasterListState} from [state file];
import {ItemMasterList} from "./itemMasterList.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CountryCodeFindFormModule, PartNumberFindFormModule,
        TipPivotGridModule,
        RouteCodeFindFormModule,
        PartFamilyFindFormModule,
        PartGroupFindFormModule,
        TipAttributeDirectivesModule,
        CommonModule,
        ItemMasterList
    ],
})
class ItemMasterListModule {
}

export {ItemMasterListModule};
