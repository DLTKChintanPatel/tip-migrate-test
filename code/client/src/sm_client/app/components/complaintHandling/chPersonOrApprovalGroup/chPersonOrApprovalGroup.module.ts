import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ChPersonOrApprovalGroupQueryModule } from './chPersonOrApprovalGroupQuery/chPersonOrApprovalGroupQuery.module';
import { ChPersonOrApprovalGroupListModule } from './chPersonOrApprovalGroupList/chPersonOrApprovalGroupList.module';
import { ChPersonOrApprovalGroup }  from './chPersonOrApprovalGroup.component';
import { chPersonOrApprovalGroupState } from './chPersonOrApprovalGroup.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        chPersonOrApprovalGroupState
      ]
    }),
    ChPersonOrApprovalGroupQueryModule,
    ChPersonOrApprovalGroupListModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ChPersonOrApprovalGroup ],
  entryComponents: []
})
class ChPersonOrApprovalGroupModule { }

export { ChPersonOrApprovalGroupModule };
