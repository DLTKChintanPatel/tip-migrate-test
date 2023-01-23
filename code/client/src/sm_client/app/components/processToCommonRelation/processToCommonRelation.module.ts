import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ProcessToCommonRelationQueryModule } from './processToCommonRelationQuery/processToCommonRelationQuery.module';
import { ProcessToCommonRelationListModule } from './processToCommonRelationList/processToCommonRelationList.module';
import { ProcessToCommonRelation }  from './processToCommonRelation.component';
import { processToCommonRelationState } from './processToCommonRelation.state';
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ProcessToCommonCriteriaModule } from "./processToCommonCriteria/processToCommonCriteria.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        processToCommonRelationState
      ]
    }),
    ProcessToCommonRelationQueryModule,
    ProcessToCommonRelationListModule,
    ProcessToCommonCriteriaModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProcessToCommonRelation ],
  entryComponents: []
})
class ProcessToCommonRelationModule { }

export { ProcessToCommonRelationModule };
