import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { cmEscalationListState } from './cmEscalationList.state';
import { CmEscalationList } from './cmEscalationList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        cmEscalationListState
      ]
    }),
  ],
  declarations: [CmEscalationList]
})
class CmEscalationListModule { }

export { CmEscalationListModule };
