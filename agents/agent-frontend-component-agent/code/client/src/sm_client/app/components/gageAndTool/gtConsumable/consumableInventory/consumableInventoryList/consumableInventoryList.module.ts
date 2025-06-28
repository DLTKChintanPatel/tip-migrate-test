import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { consumableInventoryListState } from './consumableInventoryList.state';
import { ConsumableInventoryList } from './consumableInventoryList.component';
import { GenericCodeMaintenanceListModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        consumableInventoryListState
      ]
    }),
  ],
  declarations: [ConsumableInventoryList]
})
class ConsumableInventoryListModule { }

export { ConsumableInventoryListModule };
