import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RepairOrderQueryModule } from './repairOrderQuery/repairOrderQuery.module';
import { RepairOrderListModule } from './repairOrderList/repairOrderList.module';
import { RepairOrderFormViewModule } from './repairOrderFormView/repairOrderFormView.module';
import { RepairOrder }  from './repairOrder.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { repairOrderState } from "./repairOrder.state";
import { FormsModule } from "@angular/forms";
import { RepairOrderWorkOrdersModule } from "./repairOrderWorkOrders/repairOrderWorkOrders.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        repairOrderState
      ]
    }),
    RepairOrderQueryModule,
    RepairOrderListModule,
    RepairOrderFormViewModule,
    RepairOrderWorkOrdersModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
  ],
  declarations: [ RepairOrder ],
  entryComponents: []
})
class RepairOrderModule { }

export { RepairOrderModule };
