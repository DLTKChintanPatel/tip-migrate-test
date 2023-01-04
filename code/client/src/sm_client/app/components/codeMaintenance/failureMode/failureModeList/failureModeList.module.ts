import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { failureModeListState } from './failureModeList.state';
import { FailureModeList } from './failureModeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        failureModeListState
      ]
    }),
  ],
  declarations: [FailureModeList]
})
class FailureModeListModule { }

export { FailureModeListModule };
