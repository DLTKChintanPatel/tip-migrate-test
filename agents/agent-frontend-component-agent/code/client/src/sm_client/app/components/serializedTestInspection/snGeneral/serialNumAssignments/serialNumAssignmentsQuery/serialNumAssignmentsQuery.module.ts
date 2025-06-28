import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { SerialNumAssignmentsQuery }  from './serialNumAssignmentsQuery.component';
import { SerialNumAssignmentsQueryState } from './serialNumAssignmentsQuery.state';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { ModelNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module";
import { SerialAssignFindFormModule } from "src/sm_client/app/components/common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [TipTrimSpaceModule, CommonModule,
    UIRouterModule.forChild({
      states: [
        SerialNumAssignmentsQueryState
      ]
    }),
    FormsModule,
    TipAttributeDirectivesModule,
    TipDateFieldModule,
    LoginIdFindFormModule,
    OperationFindFormModule,
    LocationFindFormModule,
    CustomerFindFormModule,
    ContractFindFormModule,
    ModelNumberFindFormModule,
    SerialAssignFindFormModule,
    ProjectFindFormModule
  ],
  declarations: [ SerialNumAssignmentsQuery ],
  
})
class SerialNumAssignmentsQueryModule { }

export { SerialNumAssignmentsQueryModule };
