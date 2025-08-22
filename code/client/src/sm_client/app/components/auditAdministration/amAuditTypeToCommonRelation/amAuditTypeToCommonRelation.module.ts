import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { AmAuditTypeQueryModule } from "./amAuditTypeQuery/amAuditTypeQuery.module";
import { AmAuditTypeListModule } from './amAuditTypeList/amAuditTypeList.module';
import { AmAuditTypeToCommonCritModule } from "./amAuditTypeToCommonCrit/amAuditTypeToCommonCrit.module";
import { AmAuditTypeToCommonRelation }  from './amAuditTypeToCommonRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        AmAuditTypeQueryModule,
        AmAuditTypeListModule,
        AmAuditTypeToCommonCritModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        AmAuditTypeToCommonRelation
    ],
})
class AmAuditTypeToCommonRelationModule { }

export { AmAuditTypeToCommonRelationModule };
