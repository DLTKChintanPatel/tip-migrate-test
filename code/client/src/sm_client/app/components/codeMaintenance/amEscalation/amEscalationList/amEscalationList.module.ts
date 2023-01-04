import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { amEscalationListState } from './amEscalationList.state';
import { AmEscalationList } from './amEscalationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { AmEscalationQueryModule } from "../amEscalationQuery/amEscalationQuery.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    AmEscalationQueryModule,
    UIRouterModule.forChild({
      states: [
        amEscalationListState
      ]
    }),
  ],
  declarations: [AmEscalationList]
})
class AmEscalationListModule { }

export { AmEscalationListModule };
