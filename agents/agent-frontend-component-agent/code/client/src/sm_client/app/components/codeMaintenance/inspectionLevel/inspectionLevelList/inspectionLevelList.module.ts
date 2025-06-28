import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { inspectionLevelListState } from './inspectionLevelList.state';
import { InspectionLevelList } from './inspectionLevelList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        inspectionLevelListState
      ]
    }),
  ],
  declarations: [InspectionLevelList]
})
class InspectionLevelListModule { }

export { InspectionLevelListModule };
