import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { DmDepartmentToApprovalRelationQueryModule } from './dmDepartmentToApprovalRelationQuery/dmDepartmentToApprovalRelationQuery.module';
import { DmDepartmentToApprovalRelationListModule } from './dmDepartmentToApprovalRelationList/dmDepartmentToApprovalRelationList.module';
import { DmDepartmentToApprovalRelationFormViewModule } from './dmDepartmentToApprovalRelationFormView/dmDepartmentToApprovalRelationFormView.module';
import { DmDepartmentToApprovalRelation }  from './dmDepartmentToApprovalRelation.component';
import { dmDepartmentToApprovalRelationState } from './dmDepartmentToApprovalRelation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        dmDepartmentToApprovalRelationState
      ]
    }),
    DmDepartmentToApprovalRelationQueryModule,
    DmDepartmentToApprovalRelationListModule,
    DmDepartmentToApprovalRelationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ DmDepartmentToApprovalRelation ],
  entryComponents: []
})
class DmDepartmentToApprovalRelationModule { }

export { DmDepartmentToApprovalRelationModule };
