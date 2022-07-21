import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ContractToProgramRelationQueryModule } from './contractToProgramRelationQuery/contractToProgramRelationQuery.module';
import { ContractToProgramRelationListModule } from './contractToProgramRelationList/contractToProgramRelationList.module';
import { ContractToProgramRelation }  from './contractToProgramRelation.component';
import { contractToProgramRelationState } from './contractToProgramRelation.state';
import {GenericCodeMaintenanceModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import {GenericCodeMaintenanceHeaderButtonRowModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import {GenericCodeMaintenanceTabsModule} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
//import { ContractToProgramRelationProgramCodeModule } from "./contractToProgramRelationProgramCode/contractToProgramRelationProgramCode.module";
//import { ContractToProgramRelationFormView } from "./contractToProgramRelationFormView/contractToProgramRelationFormView.component";
//import { ContractToProgramRelationFormViewModule } from "./contractToProgramRelationFormView/contractToProgramRelationFormView.module";
import { ContractToProgramRelationProgramCodeModule } from "./contractToProgramRelationProgramCode/contractToProgramRelationProgramCode.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        contractToProgramRelationState
      ]
    }),
    ContractToProgramRelationQueryModule,
    ContractToProgramRelationListModule,
    ContractToProgramRelationProgramCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ContractToProgramRelation ],
  entryComponents: []
})
class ContractToProgramRelationModule { }

export { ContractToProgramRelationModule };
