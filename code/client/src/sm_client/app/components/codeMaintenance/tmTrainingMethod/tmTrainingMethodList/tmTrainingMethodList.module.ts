import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tmTrainingMethodListState } from './tmTrainingMethodList.state';
import { TmTrainingMethodList } from './tmTrainingMethodList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        tmTrainingMethodListState
      ]
    }),
  ],
  declarations: [TmTrainingMethodList]
})
class TmTrainingMethodListModule { }

export { TmTrainingMethodListModule };
