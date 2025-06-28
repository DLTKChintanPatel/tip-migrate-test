import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { contractToLocationRelationQueryState } from './contractToLocationRelationQuery.state';
import { ContractToLocationRelationQuery } from './contractToLocationRelationQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ContractFindFormModule } from "../../../../../common/findFormAngular/contractFindForm/contractFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    ContractFindFormModule,
    UIRouterModule.forChild({
      states: [
        contractToLocationRelationQueryState
      ]
    }),
  ],
  declarations: [ContractToLocationRelationQuery]
})
class ContractToLocationRelationQueryModule { }

export { ContractToLocationRelationQueryModule };
