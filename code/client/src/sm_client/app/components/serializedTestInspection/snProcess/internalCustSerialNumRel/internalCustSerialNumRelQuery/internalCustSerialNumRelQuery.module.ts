import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
// MIGRATION: State import disabled
// import {internalCustSerialNumRelQueryState} from [state file];
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {InternalCustSerialNumRelQuery} from "./internalCustSerialNumRelQuery.component";
import {PartNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {OperationFindFormModule} from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import {WorkOrderFindFormModule} from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import {LocationFindFormModule} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import {ModelNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module";
import {SerialAssignFindFormModule} from "src/sm_client/app/components/common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import {ProjectFindFormModule} from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import {ContractFindFormModule} from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import {CustomerFindFormModule} from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        PartNumberFindFormModule,
        OperationFindFormModule,
        WorkOrderFindFormModule,
        LocationFindFormModule,
        ModelNumberFindFormModule,
        SerialAssignFindFormModule,
        ProjectFindFormModule,
        ContractFindFormModule,
        CustomerFindFormModule,
        InternalCustSerialNumRelQuery
    ],
})
class InternalCustSerialNumRelQueryModule { }

export { InternalCustSerialNumRelQueryModule };
