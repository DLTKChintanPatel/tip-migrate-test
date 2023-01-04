import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProjectToProgramRelationQueryModule } from './projectToProgramRelationQuery/projectToProgramRelationQuery.module';
import { ProjectToProgramRelationListModule } from './projectToProgramRelationList/projectToProgramRelationList.module';
import { ProjectToProgramRelation }  from './projectToProgramRelation.component';
import { projectToProgramRelationState } from './projectToProgramRelation.state';
import {GenericCodeMaintenanceModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import {GenericCodeMaintenanceHeaderButtonRowModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import {GenericCodeMaintenanceTabsModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ProjectToProgramRelationProgramCodeModule } from "./projectToProgramRelationProgramCode/projectToProgramRelationProgramCode.module";


@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        projectToProgramRelationState
      ]
    }),
    ProjectToProgramRelationQueryModule,
    ProjectToProgramRelationListModule,
    ProjectToProgramRelationProgramCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProjectToProgramRelation ],
  entryComponents: []
})
class ProjectToProgramRelationModule { }

export { ProjectToProgramRelationModule };
