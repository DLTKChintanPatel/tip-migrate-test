import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { caEscalationListState } from './caEscalationList.state';
import { CaEscalationList } from './caEscalationList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        caEscalationListState
      ]
    }),
  ],
  declarations: [CaEscalationList]
})
class CaEscalationListModule { }

export { CaEscalationListModule };
