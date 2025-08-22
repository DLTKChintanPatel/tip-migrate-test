import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ProjectToProgramRelationQueryModule } from './projectToProgramRelationQuery/projectToProgramRelationQuery.module';
import { ProjectToProgramRelationListModule } from './projectToProgramRelationList/projectToProgramRelationList.module';
import { ProjectToProgramRelation }  from './projectToProgramRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {GenericCodeMaintenanceModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import {GenericCodeMaintenanceHeaderButtonRowModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import {GenericCodeMaintenanceTabsModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// import { ProjectToProgramRelationProgramCodeModule } from './projectToProgramRelation.component';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ProjectToProgramRelationQueryModule,
        ProjectToProgramRelationListModule,
        // ProjectToProgramRelationProgramCodeModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ProjectToProgramRelation
    ],
})
class ProjectToProgramRelationModule { }

export { ProjectToProgramRelationModule };
