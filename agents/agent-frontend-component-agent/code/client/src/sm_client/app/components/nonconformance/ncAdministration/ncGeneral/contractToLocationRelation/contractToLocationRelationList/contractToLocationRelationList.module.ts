import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { contractToLocationRelationListState } from './contractToLocationRelationList.state';
import { ContractToLocationRelationList } from './contractToLocationRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        contractToLocationRelationListState
      ]
    }),
  ],
  declarations: [ContractToLocationRelationList]
})
class ContractToLocationRelationListModule { }

export { ContractToLocationRelationListModule };
