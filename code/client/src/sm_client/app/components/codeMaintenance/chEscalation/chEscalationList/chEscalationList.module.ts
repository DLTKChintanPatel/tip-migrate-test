import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { chEscalationListState } from './chEscalationList.state';
import { ChEscalationList } from './chEscalationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        chEscalationListState
      ]
    }),
  ],
  declarations: [ChEscalationList]
})
class ChEscalationListModule { }

export { ChEscalationListModule };
