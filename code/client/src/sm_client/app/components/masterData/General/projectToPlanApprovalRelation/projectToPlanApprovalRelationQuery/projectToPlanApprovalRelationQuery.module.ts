import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { projectToPlanApprovalRelationQueryState } from './projectToPlanApprovalRelationQuery.state';
import { ProjectToPlanApprovalRelationQuery } from './projectToPlanApprovalRelationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {GenericCodeMaintenanceQueryModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    ProjectFindFormModule,
    ContractFindFormModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        projectToPlanApprovalRelationQueryState
      ]
    }),
  ],
  declarations: [ProjectToPlanApprovalRelationQuery]
})
class ProjectToPlanApprovalRelationQueryModule { }

export { ProjectToPlanApprovalRelationQueryModule };
