import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FactoryToDefectRelationQueryModule } from './factoryToDefectRelationQuery/factoryToDefectRelationQuery.module';
import { FactoryToDefectRelationListModule } from './factoryToDefectRelationList/factoryToDefectRelationList.module';
import { FactoryToDefectRelationDefectCodeModule } from './factoryToDefectRelationDefectCode/factoryToDefectRelationDefectCode.module';
import { FactoryToDefectRelation }  from './factoryToDefectRelation.component';
import { factoryToDefectRelationState } from './factoryToDefectRelation.state';
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        factoryToDefectRelationState
      ]
    }),
    FactoryToDefectRelationQueryModule,
    FactoryToDefectRelationListModule,
    FactoryToDefectRelationDefectCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ FactoryToDefectRelation ],
  entryComponents: []
})
class FactoryToDefectRelationModule { }

export { FactoryToDefectRelationModule };
