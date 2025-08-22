import {CommonModule} from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {LetterListModule} from './letterList/letterList.module';
import {HeaderModule} from './header/header.module';
import {SupplierCommAdmin} from './supplierCommAdmin.component';
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {supplierCommAdminState} from [state file];
import {IntroductionModule} from "./introduction/introduction.module";
import {ClosingModule} from "./closing/closing.module";
import {ChartModule} from "./chart/chart.module";
import {BodytextModule} from "./bodytext/bodytext.module";
import {GenericCodeMaintenanceTabsModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LetterListModule, HeaderModule,
        IntroductionModule,
        ClosingModule,
        ChartModule,
        BodytextModule,
        GenericCodeMaintenanceTabsModule,
        SupplierCommAdmin
    ],
})
class SupplierCommAdminModule {
}

export {SupplierCommAdminModule};
