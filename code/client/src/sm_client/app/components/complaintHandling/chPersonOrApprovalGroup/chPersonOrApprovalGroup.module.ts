import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ChPersonOrApprovalGroupQueryModule } from './chPersonOrApprovalGroupQuery/chPersonOrApprovalGroupQuery.module';
import { ChPersonOrApprovalGroupListModule } from './chPersonOrApprovalGroupList/chPersonOrApprovalGroupList.module';
import { ChPersonOrApprovalGroup }  from './chPersonOrApprovalGroup.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { chPersonOrApprovalGroupState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ChPersonOrApprovalGroupQueryModule,
    ChPersonOrApprovalGroupListModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ChPersonOrApprovalGroup ],
  
})
class ChPersonOrApprovalGroupModule { }

export { ChPersonOrApprovalGroupModule };
