import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ConsumableInventoryQueryModule } from './consumableInventoryQuery/consumableInventoryQuery.module';
import { ConsumableInventoryListModule } from './consumableInventoryList/consumableInventoryList.module';
import { ConsumableInventoryFormViewModule } from './consumableInventoryFormView/consumableInventoryFormView.module';
import { ConsumableInventory }  from './consumableInventory.component';
import { consumableInventoryState } from './consumableInventory.state';
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        consumableInventoryState
      ]
    }),
    ConsumableInventoryQueryModule,
    ConsumableInventoryListModule,
    ConsumableInventoryFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ConsumableInventory ],
  entryComponents: []
})
class ConsumableInventoryModule { }

export { ConsumableInventoryModule };
