import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { DefectLocationToDefectRelationQueryModule } from './defectLocationToDefectRelationQuery/defectLocationToDefectRelationQuery.module';
import { DefectLocationToDefectRelationListModule } from './defectLocationToDefectRelationList/defectLocationToDefectRelationList.module';
import { DefectLocationToDefectRelationDefectCodeModule } from './defectLocationToDefectRelationDefectCode/defectLocationToDefectRelationDefectCode.module';
import { DefectLocationToDefectRelation }  from './defectLocationToDefectRelation.component';
import { defectLocationToDefectRelationState } from './defectLocationToDefectRelation.state';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        defectLocationToDefectRelationState
      ]
    }),
    DefectLocationToDefectRelationQueryModule,
    DefectLocationToDefectRelationListModule,
    DefectLocationToDefectRelationDefectCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DefectLocationToDefectRelation ],
  entryComponents: []
})
class DefectLocationToDefectRelationModule { }

export { DefectLocationToDefectRelationModule };
