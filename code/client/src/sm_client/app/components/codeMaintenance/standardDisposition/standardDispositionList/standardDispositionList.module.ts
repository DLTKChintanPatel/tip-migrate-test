import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { standardDispositionListState } from './standardDispositionList.state';
import { StandardDispositionList } from './standardDispositionList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        standardDispositionListState
      ]
    }),
  ],
  declarations: [StandardDispositionList]
})
class StandardDispositionListModule { }

export { StandardDispositionListModule };
