import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { projectToPlanApprovalRelationListState } from './projectToPlanApprovalRelationList.state';
import { ProjectToPlanApprovalRelationList } from './projectToPlanApprovalRelationList.component';
import {GenericCodeMaintenanceListModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        projectToPlanApprovalRelationListState
      ]
    }),
  ],
  declarations: [ProjectToPlanApprovalRelationList]
})
class ProjectToPlanApprovalRelationListModule { }

export { ProjectToPlanApprovalRelationListModule };
