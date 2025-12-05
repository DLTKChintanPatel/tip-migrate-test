import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { FederalsupplycodequeryModule } from './federalSupplyCodeQuery/federalSupplyCodeQuery.module';
import { FederalsupplycodelistModule } from './federalSupplyCodeList/federalSupplyCodeList.module';
import { FederalSupplyCodeFormViewModule } from './federalSupplyCodeFormView/federalSupplyCodeFormView.module';
import { FederalSupplyCode }  from './federalSupplyCode.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        FederalsupplycodequeryModule, FederalsupplycodelistModule,
        FederalSupplyCodeFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
        // MIGRATION: FederalSupplyCode removed - now standalone component
    ],
})
class FederalSupplyCodeModule { }

export { FederalSupplyCodeModule };
