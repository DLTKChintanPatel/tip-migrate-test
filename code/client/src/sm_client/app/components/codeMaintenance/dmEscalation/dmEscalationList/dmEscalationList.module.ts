import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { dmEscalationListState } from './dmEscalationList.state';
import { DmEscalationList } from './dmEscalationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        dmEscalationListState
      ]
    }),
  ],
  declarations: [DmEscalationList]
})
class DmEscalationListModule { }

export { DmEscalationListModule };
