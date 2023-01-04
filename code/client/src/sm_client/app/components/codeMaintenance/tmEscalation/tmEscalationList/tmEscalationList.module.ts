import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tmEscalationListState } from './tmEscalationList.state';
import { TmEscalationList } from './tmEscalationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        tmEscalationListState
      ]
    }),
  ],
  declarations: [TmEscalationList]
})
class TmEscalationListModule { }

export { TmEscalationListModule };
