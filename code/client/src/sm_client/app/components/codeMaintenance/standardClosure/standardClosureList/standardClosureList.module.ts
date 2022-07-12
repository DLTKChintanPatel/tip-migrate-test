import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { standardClosureListState } from './standardClosureList.state';
import { StandardClosureList } from './standardClosureList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        standardClosureListState
      ]
    }),
  ],
  declarations: [StandardClosureList]
})
class StandardClosureListModule { }

export { StandardClosureListModule };
