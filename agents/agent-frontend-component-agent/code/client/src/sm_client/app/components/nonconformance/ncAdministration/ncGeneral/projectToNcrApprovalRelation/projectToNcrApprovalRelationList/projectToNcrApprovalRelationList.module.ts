import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { ProjectToNcrApprovalRelationList } from "./projectToNcrApprovalRelationList.component";
import { projectToNcrApprovalRelationListState } from './projectToNcrApprovalRelationList.state';


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        projectToNcrApprovalRelationListState
      ]
    }),
  ],
  declarations: [ProjectToNcrApprovalRelationList]
})
class ProjectToNcrApprovalRelationListModule { }

export { ProjectToNcrApprovalRelationListModule };
