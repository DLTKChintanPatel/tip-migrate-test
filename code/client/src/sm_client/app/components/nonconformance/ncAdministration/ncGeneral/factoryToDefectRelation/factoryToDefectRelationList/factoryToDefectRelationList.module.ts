import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { factoryToDefectRelationListState } from './factoryToDefectRelationList.state';
import { FactoryToDefectRelationList } from './factoryToDefectRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        factoryToDefectRelationListState
      ]
    }),
  ],
  declarations: [FactoryToDefectRelationList]
})
class FactoryToDefectRelationListModule { }

export { FactoryToDefectRelationListModule };
