import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ContractToLocationRelationQueryModule } from './contractToLocationRelationQuery/contractToLocationRelationQuery.module';
import { ContractToLocationRelationListModule } from './contractToLocationRelationList/contractToLocationRelationList.module';
import { ContractToLocationRelationLocationCodeModule } from './contractToLocationRelationLocationCode/contractToLocationRelationLocationCode.module';
import { ContractToLocationRelation }  from './contractToLocationRelation.component';
import { contractToLocationRelationState } from './contractToLocationRelation.state';
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        contractToLocationRelationState
      ]
    }),
    ContractToLocationRelationQueryModule,
    ContractToLocationRelationListModule,
    ContractToLocationRelationLocationCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ContractToLocationRelation ],
  entryComponents: []
})
class ContractToLocationRelationModule { }

export { ContractToLocationRelationModule };
