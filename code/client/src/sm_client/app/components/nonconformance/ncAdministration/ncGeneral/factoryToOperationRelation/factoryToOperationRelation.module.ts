import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";

import { FactoryToOperationRelationQueryModule } from './factoryToOperationRelationQuery/factoryToOperationRelationQuery.module';
import { FactoryToOperationRelationListModule } from './factoryToOperationRelationList/factoryToOperationRelationList.module';
import { FactoryToOperationRelationOperationCodeModule } from './factoryToOperationRelationOperationCode/factoryToOperationRelationOperationCode.module';
import { FactoryToOperationRelation }  from './factoryToOperationRelation.component';
import { factoryToOperationRelationState } from './factoryToOperationRelation.state';
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        factoryToOperationRelationState
      ]
    }),
    FactoryToOperationRelationQueryModule,
    FactoryToOperationRelationListModule,
    FactoryToOperationRelationOperationCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FactoryToOperationRelation ],
  entryComponents: []
})
class FactoryToOperationRelationModule { }

export { FactoryToOperationRelationModule };
