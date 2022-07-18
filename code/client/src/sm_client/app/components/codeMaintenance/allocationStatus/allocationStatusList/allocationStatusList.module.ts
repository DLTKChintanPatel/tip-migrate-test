import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { allocationStatusListState } from './allocationStatusList.state';
import { AllocationStatusList } from './allocationStatusList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        allocationStatusListState
      ]
    }),
  ],
  declarations: [AllocationStatusList]
})
class AllocationStatusListModule { }

export { AllocationStatusListModule };
