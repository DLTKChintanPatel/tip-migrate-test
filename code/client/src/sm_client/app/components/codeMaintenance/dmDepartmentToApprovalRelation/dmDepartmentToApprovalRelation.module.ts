import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { DmDepartmentToApprovalRelationQueryModule } from './dmDepartmentToApprovalRelationQuery/dmDepartmentToApprovalRelationQuery.module';
import { DmDepartmentToApprovalRelationListModule } from './dmDepartmentToApprovalRelationList/dmDepartmentToApprovalRelationList.module';
import { DmDepartmentToApprovalRelationFormViewModule } from './dmDepartmentToApprovalRelationFormView/dmDepartmentToApprovalRelationFormView.module';
import { DmDepartmentToApprovalRelation }  from './dmDepartmentToApprovalRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        DmDepartmentToApprovalRelationQueryModule, DmDepartmentToApprovalRelationListModule,
        DmDepartmentToApprovalRelationFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        DmDepartmentToApprovalRelation
    ],
})
class DmDepartmentToApprovalRelationModule { }

export { DmDepartmentToApprovalRelationModule };
