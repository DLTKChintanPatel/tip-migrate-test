import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { stockRoomLocationListState } from './stockRoomLocationList.state';
import { StockRoomLocationList } from './stockRoomLocationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        stockRoomLocationListState
      ]
    }),
  ],
  declarations: [StockRoomLocationList]
})
class StockRoomLocationListModule { }

export { StockRoomLocationListModule };
