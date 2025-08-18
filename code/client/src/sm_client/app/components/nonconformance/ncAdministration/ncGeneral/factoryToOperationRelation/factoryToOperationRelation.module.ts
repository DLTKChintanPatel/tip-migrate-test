import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";

import { FactoryToOperationRelationQueryModule } from './factoryToOperationRelationQuery/factoryToOperationRelationQuery.module';
import { FactoryToOperationRelationListModule } from './factoryToOperationRelationList/factoryToOperationRelationList.module';
import { FactoryToOperationRelationOperationCodeModule } from './factoryToOperationRelationOperationCode/factoryToOperationRelationOperationCode.module';
import { FactoryToOperationRelation }  from './factoryToOperationRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { factoryToOperationRelationState } from ...;
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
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
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FactoryToOperationRelation ],
  
})
class FactoryToOperationRelationModule { }

export { FactoryToOperationRelationModule };
