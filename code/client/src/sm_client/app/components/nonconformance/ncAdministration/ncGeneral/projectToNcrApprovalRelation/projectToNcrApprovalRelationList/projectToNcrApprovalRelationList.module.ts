import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { ProjectToNcrApprovalRelationList } from "./projectToNcrApprovalRelationList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { projectToNcrApprovalRelationListState } from ...;


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ProjectToNcrApprovalRelationList]
})
class ProjectToNcrApprovalRelationListModule { }

export { ProjectToNcrApprovalRelationListModule };
