import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { chPersonOrApprovalGroupQueryState } from './chPersonOrApprovalGroupQuery.state';
import { ChPersonOrApprovalGroupQuery } from './chPersonOrApprovalGroupQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { GenericCodeMaintenanceQueryModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    LoginIdFindFormModule,
    DepartmentFindFormModule,
    UIRouterModule.forChild({
      states: [
        chPersonOrApprovalGroupQueryState
      ]
    }),
  ],
  declarations: [ChPersonOrApprovalGroupQuery]
})
class ChPersonOrApprovalGroupQueryModule { }

export { ChPersonOrApprovalGroupQueryModule };
