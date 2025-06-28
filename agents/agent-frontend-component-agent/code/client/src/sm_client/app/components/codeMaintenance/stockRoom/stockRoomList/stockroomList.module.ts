import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { stockroomListState } from './stockroomList.state';
import { StockroomList } from './stockroomList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        stockroomListState
      ]
    }),
  ],
  declarations: [StockroomList]
})
class StockroomListModule { }

export { StockroomListModule };
