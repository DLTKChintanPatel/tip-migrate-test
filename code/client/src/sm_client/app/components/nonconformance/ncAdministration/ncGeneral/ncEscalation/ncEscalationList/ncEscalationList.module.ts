import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ncEscalationListState } from './ncEscalationList.state';
import { NcEscalationList } from './ncEscalationList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        ncEscalationListState
      ]
    }),
  ],
  declarations: [NcEscalationList]
})
class NcEscalationListModule { }

export { NcEscalationListModule };
