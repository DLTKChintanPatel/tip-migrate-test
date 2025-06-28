import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { environmentListState } from './environmentList.state';
import { EnvironmentList } from './environmentList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        environmentListState
      ]
    }),
  ],
  declarations: [EnvironmentList]
})
class EnvironmentListModule { }

export { EnvironmentListModule };
