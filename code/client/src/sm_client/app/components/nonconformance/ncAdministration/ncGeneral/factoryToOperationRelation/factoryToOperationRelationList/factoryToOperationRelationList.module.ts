import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { factoryToOperationRelationListState } from './factoryToOperationRelationList.state';
import { FactoryToOperationRelationList } from './factoryToOperationRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        factoryToOperationRelationListState
      ]
    }),
  ],
  declarations: [FactoryToOperationRelationList]
})
class FactoryToOperationRelationListModule { }

export { FactoryToOperationRelationListModule };
