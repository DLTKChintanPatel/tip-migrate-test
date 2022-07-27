import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProjectToPlanApprovalRelationQueryModule } from './projectToPlanApprovalRelationQuery/projectToPlanApprovalRelationQuery.module';
import { ProjectToPlanApprovalRelationListModule } from './projectToPlanApprovalRelationList/projectToPlanApprovalRelationList.module';
import { ProjectToPlanApprovalRelationFormViewModule } from './projectToPlanApprovalRelationFormView/projectToPlanApprovalRelationFormView.module';
import { ProjectToPlanApprovalRelation }  from './projectToPlanApprovalRelation.component';
import { projectToPlanApprovalRelationState } from './projectToPlanApprovalRelation.state';
import {GenericCodeMaintenanceModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import {GenericCodeMaintenanceHeaderButtonRowModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import {GenericCodeMaintenanceTabsModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        projectToPlanApprovalRelationState
      ]
    }),
    ProjectToPlanApprovalRelationQueryModule,
    ProjectToPlanApprovalRelationListModule,
    ProjectToPlanApprovalRelationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProjectToPlanApprovalRelation ],
  entryComponents: []
})
class ProjectToPlanApprovalRelationModule { }

export { ProjectToPlanApprovalRelationModule };
