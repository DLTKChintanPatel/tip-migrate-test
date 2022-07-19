import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { fmeEscalationListState } from './fmeEscalationList.state';
import { FmeEscalationList } from './fmeEscalationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        fmeEscalationListState
      ]
    }),
  ],
  declarations: [FmeEscalationList]
})
class FmeEscalationListModule { }

export { FmeEscalationListModule };
