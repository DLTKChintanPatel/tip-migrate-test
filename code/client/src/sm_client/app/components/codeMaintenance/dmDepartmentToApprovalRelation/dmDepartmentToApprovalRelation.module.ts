import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { DmDepartmentToApprovalRelationQueryModule } from './dmDepartmentToApprovalRelationQuery/dmDepartmentToApprovalRelationQuery.module';
import { DmDepartmentToApprovalRelationListModule } from './dmDepartmentToApprovalRelationList/dmDepartmentToApprovalRelationList.module';
import { DmDepartmentToApprovalRelationFormViewModule } from './dmDepartmentToApprovalRelationFormView/dmDepartmentToApprovalRelationFormView.module';
import { DmDepartmentToApprovalRelation }  from './dmDepartmentToApprovalRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { dmDepartmentToApprovalRelationState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        DmDepartmentToApprovalRelationQueryModule,DmDepartmentToApprovalRelationListModule,
    DmDepartmentToApprovalRelationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DmDepartmentToApprovalRelation ],
})
class DmDepartmentToApprovalRelationModule { }

export { DmDepartmentToApprovalRelationModule };
