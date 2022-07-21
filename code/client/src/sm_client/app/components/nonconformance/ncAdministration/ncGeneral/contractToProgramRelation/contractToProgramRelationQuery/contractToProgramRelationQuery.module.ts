import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { contractToProgramRelationQueryState } from './contractToProgramRelationQuery.state';
import { ContractToProgramRelationQuery } from './contractToProgramRelationQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {GenericCodeMaintenanceQueryModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import {GenericCodeMaintenanceQueryButtonRowModule} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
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
