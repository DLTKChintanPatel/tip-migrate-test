import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { factoryToDispositionRelationListState } from './factoryToDispositionRelationList.state';
import { FactoryToDispositionRelationList } from './factoryToDispositionRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        factoryToDispositionRelationListState
      ]
    }),
  ],
  declarations: [ FactoryToDispositionRelationList ]
})
class FactoryToDispositionRelationListModule { }

export { FactoryToDispositionRelationListModule };
