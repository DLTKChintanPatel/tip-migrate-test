import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ProjectToProgramRelationQueryModule } from './projectToProgramRelationQuery/projectToProgramRelationQuery.module';
import { ProjectToProgramRelationListModule } from './projectToProgramRelationList/projectToProgramRelationList.module';
import { ProjectToProgramRelation }  from './projectToProgramRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { projectToProgramRelationState } from ...;
import {GenericCodeMaintenanceModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import {GenericCodeMaintenanceHeaderButtonRowModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import {GenericCodeMaintenanceTabsModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ProjectToProgramRelationProgramCodeModule } from "./projectToProgramRelationProgramCode/projectToProgramRelationProgramCode.module";


@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ProjectToProgramRelationQueryModule,
    ProjectToProgramRelationListModule,
    ProjectToProgramRelationProgramCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProjectToProgramRelation ],
  
})
class ProjectToProgramRelationModule { }

export { ProjectToProgramRelationModule };
