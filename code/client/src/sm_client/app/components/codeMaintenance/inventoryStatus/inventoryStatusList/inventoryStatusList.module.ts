import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { inventoryStatusListState } from './inventoryStatusList.state';
import { InventoryStatusList } from './inventoryStatusList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        inventoryStatusListState
      ]
    }),
  ],
  declarations: [InventoryStatusList]
})
class InventoryStatusListModule { }

export { InventoryStatusListModule };
