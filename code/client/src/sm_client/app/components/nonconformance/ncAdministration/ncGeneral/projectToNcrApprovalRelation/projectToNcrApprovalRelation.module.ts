import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ProjectToNcrApprovalRelationQueryModule } from './projectToNcrApprovalRelationQuery/projectToNcrApprovalRelationQuery.module';
import { ProjectToNcrApprovalRelationListModule } from './projectToNcrApprovalRelationList/projectToNcrApprovalRelationList.module';
import { ProjectToNcrApprovalRelation }  from './projectToNcrApprovalRelation.component';
import { projectToNcrApprovalRelationState } from './projectToNcrApprovalRelation.state';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ProjectToNcrApprovalRelationResultModule } from "./projectToNcrApprovalRelationResult/projectToNcrApprovalRelationResult.module";


@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        projectToNcrApprovalRelationState
      ]
    }),
    ProjectToNcrApprovalRelationQueryModule,
    ProjectToNcrApprovalRelationListModule,
    ProjectToNcrApprovalRelationResultModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProjectToNcrApprovalRelation ],
  entryComponents: []
})
class ProjectToNcrApprovalRelationModule { }

export { ProjectToNcrApprovalRelationModule };
