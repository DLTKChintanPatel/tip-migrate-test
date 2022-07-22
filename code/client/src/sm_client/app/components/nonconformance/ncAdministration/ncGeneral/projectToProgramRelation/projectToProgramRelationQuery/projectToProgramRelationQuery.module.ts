import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { projectToProgramRelationQueryState } from './projectToProgramRelationQuery.state';
import { ProjectToProgramRelationQuery } from './projectToProgramRelationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {GenericCodeMaintenanceQueryModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    ProjectFindFormModule,
    UIRouterModule.forChild({
      states: [
        projectToProgramRelationQueryState
      ]
    }),
  ],
  declarations: [ProjectToProgramRelationQuery]
})
class ProjectToProgramRelationQueryModule { }

export { ProjectToProgramRelationQueryModule };
