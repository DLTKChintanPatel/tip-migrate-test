import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ContractToProgramRelationQueryModule } from './contractToProgramRelationQuery/contractToProgramRelationQuery.module';
import { ContractToProgramRelationListModule } from './contractToProgramRelationList/contractToProgramRelationList.module';
import { ContractToProgramRelation }  from './contractToProgramRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { contractToProgramRelationState } from ...;
import {GenericCodeMaintenanceModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import {GenericCodeMaintenanceHeaderButtonRowModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import {GenericCodeMaintenanceTabsModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ContractToProgramRelationProgramCodeModule } from "./contractToProgramRelationProgramCode/contractToProgramRelationProgramCode.module";

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ContractToProgramRelationQueryModule,
    ContractToProgramRelationListModule,
    ContractToProgramRelationProgramCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ContractToProgramRelation ],
  
})
class ContractToProgramRelationModule { }

export { ContractToProgramRelationModule };
