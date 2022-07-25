import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { DefectToFactoryRelationQueryModule } from './defectToFactoryRelationQuery/defectToFactoryRelationQuery.module';
import { DefectToFactoryRelationListModule } from './defectToFactoryRelationList/defectToFactoryRelationList.module';
import { DefectToFactoryRelationFactoryCodeModule } from './defectToFactoryRelationFactoryCode/defectToFactoryRelationFactoryCode.module';
import { DefectToFactoryRelation }  from './defectToFactoryRelation.component';
import { defectToFactoryRelationState } from './defectToFactoryRelation.state';
import { GenericCodeMaintenanceModule } from "../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        defectToFactoryRelationState
      ]
    }),
    DefectToFactoryRelationQueryModule,
    DefectToFactoryRelationListModule,
    DefectToFactoryRelationFactoryCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DefectToFactoryRelation ],
  entryComponents: []
})
class DefectToFactoryRelationModule { }

export { DefectToFactoryRelationModule };
