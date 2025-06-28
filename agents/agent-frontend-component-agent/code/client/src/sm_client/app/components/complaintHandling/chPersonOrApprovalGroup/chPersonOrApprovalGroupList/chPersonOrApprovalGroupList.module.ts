import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { chPersonOrApprovalGroupListState } from './chPersonOrApprovalGroupList.state';
import { ChPersonOrApprovalGroupList } from './chPersonOrApprovalGroupList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        chPersonOrApprovalGroupListState
      ]
    }),
  ],
  declarations: [ChPersonOrApprovalGroupList]
})
class ChPersonOrApprovalGroupListModule { }

export { ChPersonOrApprovalGroupListModule };
