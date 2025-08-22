import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ContractToLocationRelationQueryModule } from './contractToLocationRelationQuery/contractToLocationRelationQuery.module';
import { ContractToLocationRelationListModule } from './contractToLocationRelationList/contractToLocationRelationList.module';
import { ContractToLocationRelationLocationCodeModule } from './contractToLocationRelationLocationCode/contractToLocationRelationLocationCode.module';
import { ContractToLocationRelation }  from './contractToLocationRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ContractToLocationRelationQueryModule,
        ContractToLocationRelationListModule,
        ContractToLocationRelationLocationCodeModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ContractToLocationRelation
    ],
})
class ContractToLocationRelationModule { }

export { ContractToLocationRelationModule };
