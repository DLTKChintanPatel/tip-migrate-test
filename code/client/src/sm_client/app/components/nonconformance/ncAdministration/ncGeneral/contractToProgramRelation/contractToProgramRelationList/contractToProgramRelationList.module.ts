import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { contractToProgramRelationListState } from './contractToProgramRelationList.state';
import { ContractToProgramRelationList } from './contractToProgramRelationList.component';
import {GenericCodeMaintenanceListModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        contractToProgramRelationListState
      ]
    }),
  ],
  declarations: [ContractToProgramRelationList]
})
class ContractToProgramRelationListModule { }

export { ContractToProgramRelationListModule };
