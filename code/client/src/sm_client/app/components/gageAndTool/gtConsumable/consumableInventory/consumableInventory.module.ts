import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ConsumableInventoryQueryModule } from './consumableInventoryQuery/consumableInventoryQuery.module';
import { ConsumableInventoryListModule } from './consumableInventoryList/consumableInventoryList.module';
import { ConsumableInventoryFormViewModule } from './consumableInventoryFormView/consumableInventoryFormView.module';
import { ConsumableInventory }  from './consumableInventory.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ConsumableInventoryQueryModule,
        ConsumableInventoryListModule,
        ConsumableInventoryFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ConsumableInventory
    ],
})
class ConsumableInventoryModule { }

export { ConsumableInventoryModule };
