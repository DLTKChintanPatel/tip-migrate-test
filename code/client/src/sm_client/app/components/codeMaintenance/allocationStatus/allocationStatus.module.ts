import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { AllocationStatusListModule } from './allocationStatusList/allocationStatusList.module';
import { AllocationStatusFormViewModule } from './allocationStatusFormView/allocationStatusFormView.module';
import { AllocationStatus }  from './allocationStatus.component';
import { allocationStatusState } from './allocationStatus.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        allocationStatusState
      ]
    }),
    AllocationStatusListModule,
    AllocationStatusFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    GridModule
  ],
  declarations: [ AllocationStatus ],
  entryComponents: []
})
class AllocationStatusModule { }

export { AllocationStatusModule };
