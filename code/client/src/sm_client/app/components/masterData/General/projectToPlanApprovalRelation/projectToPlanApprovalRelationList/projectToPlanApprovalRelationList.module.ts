import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { projectToPlanApprovalRelationListState } from ...;
import { ProjectToPlanApprovalRelationList } from './projectToPlanApprovalRelationList.component';
import {GenericCodeMaintenanceListModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ProjectToPlanApprovalRelationList]
})
class ProjectToPlanApprovalRelationListModule { }

export { ProjectToPlanApprovalRelationListModule };
