import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tmTrainingTypeListState } from './tmTrainingTypeList.state';
import { TmTrainingTypeList } from './tmTrainingTypeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        tmTrainingTypeListState
      ]
    }),
  ],
  declarations: [TmTrainingTypeList]
})
class TmTrainingTypeListModule { }

export { TmTrainingTypeListModule };
