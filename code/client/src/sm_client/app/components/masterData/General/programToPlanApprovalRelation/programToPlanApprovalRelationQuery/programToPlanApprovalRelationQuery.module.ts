import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { programToPlanApprovalRelationQueryState } from './programToPlanApprovalRelationQuery.state';
import { ProgramToPlanApprovalRelationQuery } from './programToPlanApprovalRelationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ProgramFindFormModule } from "../../../../common/findFormAngular/programFindForm/programFindForm.module";
import { LoginIdFindFormModule } from "../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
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
