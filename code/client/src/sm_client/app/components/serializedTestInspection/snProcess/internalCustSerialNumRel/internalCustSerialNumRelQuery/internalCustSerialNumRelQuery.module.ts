import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import {internalCustSerialNumRelQueryState} from "./internalCustSerialNumRelQuery.state";
import {TipAttributeDirectivesModule} from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {InternalCustSerialNumRelQuery} from "./internalCustSerialNumRelQuery.component";
import {PartNumberFindFormModule} from "../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {OperationFindFormModule} from "../../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import {WorkOrderFindFormModule} from "../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import {LocationFindFormModule} from "../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import {ModelNumberFindFormModule} from "../../../../common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module";
import {SerialAssignFindFormModule} from "../../../../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import {ProjectFindFormModule} from "../../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import {ContractFindFormModule} from "../../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import {CustomerFindFormModule} from "../../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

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

    ],
    declarations: [InternalCustSerialNumRelQuery]
})
class InternalCustSerialNumRelQueryModule { }

export { InternalCustSerialNumRelQueryModule };
