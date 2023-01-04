import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { StockRoomLocationQueryModule } from './stockRoomLocationQuery/stockRoomLocationQuery.module';
import { StockRoomLocationListModule } from './stockRoomLocationList/stockRoomLocationList.module';
import { StockRoomLocationFormViewModule } from './stockRoomLocationFormView/stockRoomLocationFormView.module';
import { StockRoomLocation }  from './stockRoomLocation.component';
import { stockRoomLocationState } from './stockRoomLocation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        stockRoomLocationState
      ]
    }),
    StockRoomLocationQueryModule,
    StockRoomLocationListModule,
    StockRoomLocationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ StockRoomLocation ],
  entryComponents: []
})
class StockRoomLocationModule { }

export { StockRoomLocationModule };
