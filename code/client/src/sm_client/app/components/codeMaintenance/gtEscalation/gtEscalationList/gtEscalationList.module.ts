import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { gtEscalationListState } from './gtEscalationList.state';
import { GtEscalationList } from './gtEscalationList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        gtEscalationListState
      ]
    }),
  ],
  declarations: [GtEscalationList]
})
class GtEscalationListModule { }

export { GtEscalationListModule };
