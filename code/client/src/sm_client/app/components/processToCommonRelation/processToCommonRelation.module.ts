import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { ProcesstocommonrelationqueryModule } from './processToCommonRelationQuery/processToCommonRelationQuery.module';
import { ProcesstocommonrelationlistModule } from './processToCommonRelationList/processToCommonRelationList.module';
import { ProcessToCommonRelation }  from './processToCommonRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ProcesstocommoncriteriaModule } from './processToCommonCriteria/processToCommonCriteria.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ProcesstocommonrelationqueryModule, ProcesstocommonrelationlistModule,
        ProcesstocommoncriteriaModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ProcessToCommonRelation
    ],
})
class ProcessToCommonRelationModule { }

export { ProcessToCommonRelationModule };
