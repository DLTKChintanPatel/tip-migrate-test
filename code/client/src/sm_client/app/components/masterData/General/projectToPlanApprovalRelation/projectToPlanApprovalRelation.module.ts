import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { ProjectToPlanApprovalRelationQueryModule } from './projectToPlanApprovalRelationQuery/projectToPlanApprovalRelationQuery.module';
import { ProjectToPlanApprovalRelationListModule } from './projectToPlanApprovalRelationList/projectToPlanApprovalRelationList.module';
import { ProjectToPlanApprovalRelationFormViewModule } from './projectToPlanApprovalRelationFormView/projectToPlanApprovalRelationFormView.module';
import { ProjectToPlanApprovalRelation }  from './projectToPlanApprovalRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {GenericCodeMaintenanceModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import {GenericCodeMaintenanceHeaderButtonRowModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import {GenericCodeMaintenanceTabsModule} from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ProjectToPlanApprovalRelationQueryModule, ProjectToPlanApprovalRelationListModule,
        ProjectToPlanApprovalRelationFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ProjectToPlanApprovalRelation
    ],
})
class ProjectToPlanApprovalRelationModule { }

export { ProjectToPlanApprovalRelationModule };
