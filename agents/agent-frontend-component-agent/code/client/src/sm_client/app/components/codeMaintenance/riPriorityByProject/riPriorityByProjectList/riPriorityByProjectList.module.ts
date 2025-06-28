import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { riPriorityByProjectListState } from './riPriorityByProjectList.state';
import { RiPriorityByProjectList } from './riPriorityByProjectList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByProjectListState
      ]
    }),
  ],
  declarations: [RiPriorityByProjectList]
})
class RiPriorityByProjectListModule { }

export { RiPriorityByProjectListModule };
