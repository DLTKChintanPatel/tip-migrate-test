import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tempEmptyCodeMaintenanceListState } from './tempEmptyCodeMaintenanceList.state';
import { TempEmptyCodeMaintenanceList } from './tempEmptyCodeMaintenanceList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        tempEmptyCodeMaintenanceListState
      ]
    }),
  ],
  declarations: [TempEmptyCodeMaintenanceList]
})
class TempEmptyCodeMaintenanceListModule { }

export { TempEmptyCodeMaintenanceListModule };
