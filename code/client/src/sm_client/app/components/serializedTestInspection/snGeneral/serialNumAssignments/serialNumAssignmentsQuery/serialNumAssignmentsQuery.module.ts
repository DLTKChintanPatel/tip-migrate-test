import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { SerialNumAssignmentsQuery }  from './serialNumAssignmentsQuery.component';
import { SerialNumAssignmentsQueryState } from './serialNumAssignmentsQuery.state';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ContractFindFormModule } from "../../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { LocationFindFormModule } from "../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { OperationFindFormModule } from "../../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { ModelNumberFindFormModule } from "../../../../common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module";
import { SerialAssignFindFormModule } from "../../../../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import { ProjectFindFormModule } from "../../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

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
