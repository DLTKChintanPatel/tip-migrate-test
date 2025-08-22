import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";

import { FactoryToOperationRelationQueryModule } from './factoryToOperationRelationQuery/factoryToOperationRelationQuery.module';
import { FactoryToOperationRelationListModule } from './factoryToOperationRelationList/factoryToOperationRelationList.module';
import { FactoryToOperationRelationOperationCodeModule } from './factoryToOperationRelationOperationCode/factoryToOperationRelationOperationCode.module';
import { FactoryToOperationRelation }  from './factoryToOperationRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        FactoryToOperationRelationQueryModule,
        FactoryToOperationRelationListModule,
        FactoryToOperationRelationOperationCodeModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        FactoryToOperationRelation
    ],
})
class FactoryToOperationRelationModule { }

export { FactoryToOperationRelationModule };
