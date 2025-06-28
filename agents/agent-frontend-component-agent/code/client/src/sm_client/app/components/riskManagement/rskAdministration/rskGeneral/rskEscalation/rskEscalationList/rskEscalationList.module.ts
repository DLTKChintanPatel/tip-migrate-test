import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { rskEscalationListState } from './rskEscalationList.state';
import { RskEscalationList } from './rskEscalationList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        rskEscalationListState
      ]
    }),
  ],
  declarations: [RskEscalationList]
})
class RskEscalationListModule { }

export { RskEscalationListModule };
