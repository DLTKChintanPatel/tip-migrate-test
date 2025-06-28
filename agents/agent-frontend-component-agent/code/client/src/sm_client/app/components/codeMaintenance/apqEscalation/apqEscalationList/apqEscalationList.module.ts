import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { apqEscalationListState } from './apqEscalationList.state';
import { ApqEscalationList } from './apqEscalationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        apqEscalationListState
      ]
    }),
  ],
  declarations: [ApqEscalationList]
})
class ApqEscalationListModule { }

export { ApqEscalationListModule };
