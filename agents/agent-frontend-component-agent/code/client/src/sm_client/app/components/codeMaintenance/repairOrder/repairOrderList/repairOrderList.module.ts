import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { repairOrderListState } from './repairOrderList.state';
import { RepairOrderList } from './repairOrderList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        repairOrderListState
      ]
    }),
  ],
  declarations: [RepairOrderList]
})
class RepairOrderListModule { }

export { RepairOrderListModule };
