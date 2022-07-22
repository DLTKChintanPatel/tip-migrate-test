import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProcessToDefectRelationQueryModule } from './processToDefectRelationQuery/processToDefectRelationQuery.module';
import { ProcessToDefectRelationListModule } from './processToDefectRelationList/processToDefectRelationList.module';
import { ProcessToDefectRelationDefectCodeModule } from './processToDefectRelationDefectCode/processToDefectRelationDefectCode.module';
import { ProcessToDefectRelation }  from './processToDefectRelation.component';
import { processToDefectRelationState } from './processToDefectRelation.state';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        processToDefectRelationState
      ]
    }),
    ProcessToDefectRelationQueryModule,
    ProcessToDefectRelationListModule,
    ProcessToDefectRelationDefectCodeModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProcessToDefectRelation ],
  entryComponents: []
})
class ProcessToDefectRelationModule { }

export { ProcessToDefectRelationModule };
