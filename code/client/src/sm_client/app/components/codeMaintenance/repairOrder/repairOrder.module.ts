import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { RepairOrderQueryModule } from './repairOrderQuery/repairOrderQuery.module';
import { RepairOrderListModule } from './repairOrderList/repairOrderList.module';
import { RepairOrderFormViewModule } from './repairOrderFormView/repairOrderFormView.module';
import { RepairOrder }  from './repairOrder.component';
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { repairOrderState } from ...;
import { FormsModule } from "@angular/forms";
import { RepairOrderWorkOrdersModule } from "./repairOrderWorkOrders/repairOrderWorkOrders.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        RepairOrderQueryModule,RepairOrderListModule,
    RepairOrderFormViewModule,
    RepairOrderWorkOrdersModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
  ],
  declarations: [ RepairOrder ],
  
})
class RepairOrderModule { }

export { RepairOrderModule };
