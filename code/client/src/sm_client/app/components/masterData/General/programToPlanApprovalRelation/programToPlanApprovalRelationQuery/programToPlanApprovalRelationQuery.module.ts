import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { programToPlanApprovalRelationQueryState } from './programToPlanApprovalRelationQuery.state';
import { ProgramToPlanApprovalRelationQuery } from './programToPlanApprovalRelationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    ProgramFindFormModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        programToPlanApprovalRelationQueryState
      ]
    }),
  ],
  declarations: [ProgramToPlanApprovalRelationQuery]
})
class ProgramToPlanApprovalRelationQueryModule { }

export { ProgramToPlanApprovalRelationQueryModule };
