import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { riPriorityByInspectionListState } from './riPriorityByInspectionList.state';
import { RiPriorityByInspectionList } from './riPriorityByInspectionList.component';
import { GenericCodeMaintenanceListModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByInspectionListState
      ]
    }),
  ],
  declarations: [RiPriorityByInspectionList]
})
class RiPriorityByInspectionListModule { }

export { RiPriorityByInspectionListModule };
