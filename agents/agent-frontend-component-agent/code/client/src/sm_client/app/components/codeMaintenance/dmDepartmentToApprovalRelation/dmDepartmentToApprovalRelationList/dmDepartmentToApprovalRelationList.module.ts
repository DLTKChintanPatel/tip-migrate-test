import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { dmDepartmentToApprovalRelationListState } from './dmDepartmentToApprovalRelationList.state';
import { DmDepartmentToApprovalRelationList } from './dmDepartmentToApprovalRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        dmDepartmentToApprovalRelationListState
      ]
    }),
  ],
  declarations: [DmDepartmentToApprovalRelationList]
})
class DmDepartmentToApprovalRelationListModule { }

export { DmDepartmentToApprovalRelationListModule };
