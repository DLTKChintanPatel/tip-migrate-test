import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { consumableItemListState } from './consumableItemList.state';
import { ConsumableItemList } from './consumableItemList.component';
import { GenericCodeMaintenanceListModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        consumableItemListState
      ]
    }),
  ],
  declarations: [ConsumableItemList]
})
class ConsumableItemListModule { }

export { ConsumableItemListModule };
