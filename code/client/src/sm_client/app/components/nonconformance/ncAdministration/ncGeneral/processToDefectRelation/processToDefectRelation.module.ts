import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProcessToDefectRelationQueryModule } from './processToDefectRelationQuery/processToDefectRelationQuery.module';
import { ProcessToDefectRelationListModule } from './processToDefectRelationList/processToDefectRelationList.module';
import { ProcessToDefectRelationDefectCodeModule } from './processToDefectRelationDefectCode/processToDefectRelationDefectCode.module';
import { ProcessToDefectRelation }  from './processToDefectRelation.component';
import { processToDefectRelationState } from './processToDefectRelation.state';
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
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
  
})
class ProcessToDefectRelationModule { }

export { ProcessToDefectRelationModule };
