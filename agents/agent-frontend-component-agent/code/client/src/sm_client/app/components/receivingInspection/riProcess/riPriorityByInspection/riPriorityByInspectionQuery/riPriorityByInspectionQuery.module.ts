import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { riPriorityByInspectionQueryState } from './riPriorityByInspectionQuery.state';
import { RiPriorityByInspectionQuery } from './riPriorityByInspectionQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

import { SupplierFindFormModule } from '../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { PartNumberFindFormModule } from '../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { PoNumberFindFormModule } from '../../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module';
import { ReceiverFindFormModule } from '../../../../common/findFormAngular/receiverFindForm/receiverFindForm.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    SupplierFindFormModule,
    PartNumberFindFormModule,
    PoNumberFindFormModule,
    ReceiverFindFormModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByInspectionQueryState
      ]
    }),
  ],
  declarations: [RiPriorityByInspectionQuery]
})
class RiPriorityByInspectionQueryModule { }

export { RiPriorityByInspectionQueryModule };
