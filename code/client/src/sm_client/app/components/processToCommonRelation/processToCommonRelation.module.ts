import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ProcessToCommonRelationQueryModule } from './processToCommonRelationQuery/processToCommonRelationQuery.module';
import { ProcessToCommonRelationListModule } from './processToCommonRelationList/processToCommonRelationList.module';
import { ProcessToCommonRelation }  from './processToCommonRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { processToCommonRelationState } from ...;
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ProcessToCommonCriteriaModule } from "./processToCommonCriteria/processToCommonCriteria.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        ProcessToCommonRelationQueryModule,ProcessToCommonRelationListModule,
    ProcessToCommonCriteriaModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProcessToCommonRelation ],
  
})
class ProcessToCommonRelationModule { }

export { ProcessToCommonRelationModule };
