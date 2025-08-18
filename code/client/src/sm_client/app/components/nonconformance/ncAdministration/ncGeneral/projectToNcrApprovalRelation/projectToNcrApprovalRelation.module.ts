import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { ProjectToNcrApprovalRelationQueryModule } from './projectToNcrApprovalRelationQuery/projectToNcrApprovalRelationQuery.module';
import { ProjectToNcrApprovalRelationListModule } from './projectToNcrApprovalRelationList/projectToNcrApprovalRelationList.module';
import { ProjectToNcrApprovalRelation }  from './projectToNcrApprovalRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { projectToNcrApprovalRelationState } from ...;
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ProjectToNcrApprovalRelationResultModule } from "./projectToNcrApprovalRelationResult/projectToNcrApprovalRelationResult.module";


@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ProjectToNcrApprovalRelationQueryModule,
    ProjectToNcrApprovalRelationListModule,
    ProjectToNcrApprovalRelationResultModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProjectToNcrApprovalRelation ],
  
})
class ProjectToNcrApprovalRelationModule { }

export { ProjectToNcrApprovalRelationModule };
