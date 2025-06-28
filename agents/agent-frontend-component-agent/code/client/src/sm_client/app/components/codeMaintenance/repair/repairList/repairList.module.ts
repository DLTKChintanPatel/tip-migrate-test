import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { repairListState } from './repairList.state';
import { RepairList } from './repairList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        repairListState
      ]
    }),
  ],
  declarations: [RepairList]
})
class RepairListModule { }

export { RepairListModule };
