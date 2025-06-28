import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { contractToProgramRelationQueryState } from './contractToProgramRelationQuery.state';
import { ContractToProgramRelationQuery } from './contractToProgramRelationQuery.component';
import { CommonModule } from '@angular/common';
import {GenericCodeMaintenanceQueryModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { FormsModule } from "@angular/forms";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    ContractFindFormModule,
    UIRouterModule.forChild({
      states: [
        contractToProgramRelationQueryState
      ]
    }),
  ],
  declarations: [ContractToProgramRelationQuery]
})
class ContractToProgramRelationQueryModule { }

export { ContractToProgramRelationQueryModule };
