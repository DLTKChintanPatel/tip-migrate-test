import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { projectToNcrApprovalRelationQueryState } from './projectToNcrApprovalRelationQuery.state';
import { ProjectToNcrApprovalRelationQuery } from './projectToNcrApprovalRelationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ProjectFindFormModule } from "../../../../../common/findFormAngular/projectFindForm/projectFindForm.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    ProjectFindFormModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        projectToNcrApprovalRelationQueryState
      ]
    }),
  ],
  declarations: [ProjectToNcrApprovalRelationQuery]
})
class ProjectToNcrApprovalRelationQueryModule { }

export { ProjectToNcrApprovalRelationQueryModule };
