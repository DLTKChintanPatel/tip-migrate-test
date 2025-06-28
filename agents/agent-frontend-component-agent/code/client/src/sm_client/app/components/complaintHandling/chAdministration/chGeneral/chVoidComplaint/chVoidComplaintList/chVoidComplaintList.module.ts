import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { chVoidComplaintListState } from './chVoidComplaintList.state';
import { ChVoidComplaintList } from './chVoidComplaintList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        chVoidComplaintListState
      ]
    }),
  ],
  declarations: [ChVoidComplaintList]
})
class ChVoidComplaintListModule { }

export { ChVoidComplaintListModule };
