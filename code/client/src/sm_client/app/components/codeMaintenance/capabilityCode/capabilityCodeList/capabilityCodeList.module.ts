import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { capabilityCodeListState } from './capabilityCodeList.state';
import { CapabilityCodeList } from './capabilityCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        capabilityCodeListState
      ]
    }),
  ],
  declarations: [CapabilityCodeList]
})
class CapabilityCodeListModule { }

export { CapabilityCodeListModule };
