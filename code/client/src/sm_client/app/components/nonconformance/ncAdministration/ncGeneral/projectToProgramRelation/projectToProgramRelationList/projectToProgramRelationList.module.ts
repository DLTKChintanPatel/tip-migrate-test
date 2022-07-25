import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { projectToProgramRelationListState } from './projectToProgramRelationList.state';
import { ProjectToProgramRelationList } from './projectToProgramRelationList.component';
import {GenericCodeMaintenanceListModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        projectToProgramRelationListState
      ]
    }),
  ],
  declarations: [ProjectToProgramRelationList]
})
class ProjectToProgramRelationListModule { }

export { ProjectToProgramRelationListModule };
