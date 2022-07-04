import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { StockroomQueryModule } from './stockroomQuery/stockroomQuery.module';
import { StockroomListModule } from './stockroomList/stockroomList.module';
import { StockroomFormViewModule } from './stockroomFormView/stockroomFormView.module';
import { Stockroom }  from './stockroom.component';
import { stockroomState } from './stockroom.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        stockroomState
      ]
    }),
    StockroomQueryModule,
    StockroomListModule,
    StockroomFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ Stockroom ],
  entryComponents: []
})
class StockroomModule { }

export { StockroomModule };
